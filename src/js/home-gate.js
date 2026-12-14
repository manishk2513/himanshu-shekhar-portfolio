/* ------------------------------------------------------------------
   Home — circular gate reveal
   ------------------------------------------------------------------
   The red full stop after "Selected work." grows into a large circle:
   the card stack is clipped to that circle while scrolling in, so the
   cards open out of the dot like an aperture. Once open, the clip is
   removed so nothing is ever cut off while the cards slide over one
   another. Skipped entirely with prefers-reduced-motion.
   ------------------------------------------------------------------ */

(function () {
  "use strict";

  const gate = document.querySelector("[data-gate]");
  const reveal = document.querySelector("[data-gate-reveal]");
  const dot = document.querySelector(".home-work__dot");
  const firstItem = gate.querySelector(".project-stack__item");
  const section = gate.closest(".home-work");
  if (!gate || !reveal) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const root = document.documentElement;
  let centreX = 0;
  let centreY = 0;
  let startRadius = 1;
  /* The y the first card finally pins at; the opening finishes when it gets
     there, so progress can always actually reach 1. */
  let pinTop = 0;
  let open = false;

  /* The circle is tied straight to the scroll position: fast scroll opens and
     closes it fast, slow scroll moves it slowly, and it contracts all the way
     back to nothing as you return to the full stop. */
  let targetP = 0;
  let shownP = 0;
  let loopId = 0;

  /* The dot is a real, self-sized element (see .home-work__dot in
     sections.css), so its own box is the dot's box — not the tall text line
     box a Range would report for a period glyph. Transforms are cleared while
     measuring so the origin can never drift. */
  function glyphBox() {
    if (!dot) return null;
    const previous = dot.style.transform;
    dot.style.transform = "none";
    const box = dot.getBoundingClientRect();
    dot.style.transform = previous;
    return box && box.width && box.height ? box : null;
  }

  function measure() {
    const box = gate.getBoundingClientRect();
    const dotBox = glyphBox();

    centreX = dotBox ? dotBox.left + dotBox.width / 2 - box.left : box.width / 2;
    centreY = dotBox ? dotBox.top + dotBox.height / 2 - box.top : 0;
    startRadius = 0;
    pinTop = firstItem ? parseFloat(window.getComputedStyle(firstItem).top) : 0;
    if (!isFinite(pinTop)) pinTop = 0;

    gate.style.setProperty("--gate-x", centreX.toFixed(1) + "px");
    gate.style.setProperty("--gate-y", centreY.toFixed(1) + "px");

    /* The circle wears the colour of the first (featured) project card. */
    const firstCard = gate.querySelector(".project-slide__link");
    if (firstCard) {
      const cardColour = window.getComputedStyle(firstCard).backgroundColor;
      if (cardColour && cardColour !== "transparent") {
        gate.style.setProperty("--gate-color", cardColour);
      }
    }
  }

  /* Where the scroll position is asking the gate to be, right now. */
  function readTarget() {
    const vh = window.innerHeight;
    const box = gate.getBoundingClientRect();
    const lead = firstItem ? firstItem.getBoundingClientRect().top : box.top;

    /* 0 while the first card is still below the fold, 1 as it arrives at its
       pinned position. The runway is the card's whole travel, which is as
       long as the opening can be while still finishing before the card pins. */
    const start = vh;
    const end = Math.min(vh * 0.9, pinTop + 2);
    targetP = Math.min(1, Math.max(0, (start - lead) / (start - end)));
    return { vh, box };
  }

  function paintFrame(p, vh, box) {
    const eased = p * p * (3 - 2 * p);

    /* Radius just large enough to clear the visible frame when fully open,
       so the clip can be dropped at progress 1 without a jump. Capped to a
       little over the viewport diagonal: the circle is a background, it must
       never grow into extra scrollable space under the page. */
    const centreViewportX = box.left + centreX;
    const centreViewportY = box.top + centreY;
    const reachX = Math.max(centreViewportX, window.innerWidth - centreViewportX);
    const reachY = Math.max(0, vh - centreViewportY) + 80;
    const cap = Math.hypot(window.innerWidth, vh) * 1.2;
    const need = Math.min(Math.hypot(reachX, reachY), cap);

    /* Shared with the dot (outside the gate) so the full stop grows too. */
    (section || gate).style.setProperty("--gate-p", p.toFixed(3));
    const radius = startRadius + (need - startRadius) * eased;
    gate.style.setProperty("--gate-r", radius.toFixed(1) + "px");

    /* The clip is only dropped while the circle still covers the whole frame,
       so neither dropping it (on the way in) nor restoring it (on the way back
       up) can show a seam: at that radius the circle hides nothing. */
    const nowOpen = radius >= need - 0.5;

    /* Hold the fill back while the circle is still dot-sized: at that size it
       would cover the full stop instead of growing out of it. It fades in over
       the first stretch of the opening, and is gone again once fully open. */
    const grown = Math.min(1, Math.max(0, (radius - 16) / 70));
    const fillOpacity = nowOpen ? 0 : grown;
    gate.style.setProperty("--gate-fill", fillOpacity.toFixed(3));

    if (nowOpen !== open) {
      open = nowOpen;
      gate.classList.toggle("is-gated", !nowOpen);
    }
  }

  function tick() {
    const { vh, box } = readTarget();
    shownP = targetP;
    paintFrame(shownP, vh, box);
    loopId = 0;
  }

  /* Coalesce scroll events into one paint per frame. */
  function queue() {
    if (!loopId) loopId = window.requestAnimationFrame(tick);
  }

  /* Start closed so the gate visibly opens as the stack scrolls in. */
  measure();
  gate.classList.add("is-gated");
  readTarget();
  shownP = targetP;
  paintFrame(shownP, window.innerHeight, gate.getBoundingClientRect());

  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", () => {
    measure();
    queue();
  });

  /* Fonts and images can shift the layout after first paint. */
  /* The card colour changes with the theme, so re-read it when the theme flips. */
  const themeWatcher = new MutationObserver(() => {
    measure();
    queue();
  });
  themeWatcher.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      measure();
      queue();
    });
  }
  window.addEventListener("load", () => {
    measure();
    queue();
  });
})();
