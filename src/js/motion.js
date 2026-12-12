(function () {
"use strict";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const updateMotionPreference = () => {
  document.documentElement.dataset.motion = reducedMotion.matches ? "reduced" : "full";
};

updateMotionPreference();
reducedMotion.addEventListener("change", updateMotionPreference);

if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const revealTargets = document.querySelectorAll("main > section, .project-row, .quote, .ai-card");
  revealTargets.forEach((element) => element.dataset.reveal = "");

  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      // Very tall sections (e.g. the full case-study board, tens of thousands of
      // pixels high) can never reach a percentage-of-element threshold on any
      // viewport — that left them stuck at opacity: 0 forever. Reveal them as
      // soon as their top edge enters the visible area instead.
      const isTall = entry.boundingClientRect.height > window.innerHeight;
      if (!isTall && entry.intersectionRatio < 0.08) return;
      entry.target.dataset.revealed = "";
      activeObserver.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8%", threshold: [0, 0.08] });

  revealTargets.forEach((element) => observer.observe(element));
}

/* Hero title: subtle inverse mouse parallax (rAF-lerped, fine pointers only) */
const heroStage = document.querySelector(".hero-stage");
const heroName = document.querySelector(".hero-stage__name");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

if (heroStage && heroName && !reducedMotion.matches && finePointer.matches) {
  let frameRequested = false;
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  const updateParallax = () => {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    heroName.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
    if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
      window.requestAnimationFrame(updateParallax);
    } else {
      frameRequested = false;
    }
  };

  const requestFrame = () => {
    if (frameRequested) return;
    frameRequested = true;
    window.requestAnimationFrame(updateParallax);
  };

  heroStage.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const rect = heroStage.getBoundingClientRect();
    targetX = ((event.clientX - rect.left) / rect.width - 0.5) * -18;
    targetY = ((event.clientY - rect.top) / rect.height - 0.5) * -12;
    requestFrame();
  }, { passive: true });

  heroStage.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
    requestFrame();
  });
}

/* Hero annotations: hovering (or tapping) a line lights up the body part it
   points to — that annotation brightens past resting state, siblings dim, and
   the sketched golden circle draws around the part. Tap outside clears. */
if (heroStage) {
  const annotations = heroStage.querySelectorAll(".hero-annotation");
  const circles = heroStage.querySelectorAll(".hero-circle");

  if (annotations.length || circles.length) {
    const setActive = (part) => {
      if (part) {
        heroStage.setAttribute("data-active-part", part);
      } else {
        heroStage.removeAttribute("data-active-part");
      }
      annotations.forEach((item) => {
        item.classList.toggle("is-lit", Boolean(part) && item.classList.contains(`hero-annotation--${part}`));
      });
      circles.forEach((item) => {
        item.classList.toggle("is-lit", Boolean(part) && item.classList.contains(`hero-circle--${part}`));
      });
    };

    annotations.forEach((item) => {
      const part = (item.className.match(/hero-annotation--([a-z]+)/) || [])[1];
      if (!part) return;
      item.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "touch") return;
        setActive(part);
      });
      item.addEventListener("pointerleave", (event) => {
        if (event.pointerType === "touch") return;
        setActive(null);
      });
      item.addEventListener("click", (event) => {
        if (event.pointerType !== "touch") return;
        event.stopPropagation();
        setActive(heroStage.getAttribute("data-active-part") === part ? null : part);
      });
    });

    heroStage.addEventListener("click", (event) => {
      if (event.target.closest(".hero-annotation")) return;
      setActive(null);
    });

    /* Body-part hotspots: the photo itself is interactive — hovering (or
       tapping) a part triggers the same effect as its annotation. */
    heroStage.querySelectorAll(".hero-hotspot").forEach((hotspot) => {
      const part = hotspot.dataset.part;
      if (!part) return;
      hotspot.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "touch") return;
        setActive(part);
      });
      hotspot.addEventListener("pointerleave", (event) => {
        if (event.pointerType === "touch") return;
        setActive(null);
      });
      hotspot.addEventListener("focus", () => setActive(part));
      hotspot.addEventListener("blur", () => setActive(null));
      hotspot.addEventListener("click", (event) => {
        if (event.pointerType !== "touch" && event.detail !== 0) return;
        event.stopPropagation();
        setActive(heroStage.getAttribute("data-active-part") === part ? null : part);
      });
    });
  }

  /* Anchor each hotspot and its sketched oval at the tip of that part's
     annotation arrow — the arrows already point at the body parts, so the
     tips are ground truth and stay aligned at any viewport size. */
  const personWrap = heroStage.querySelector(".hero-stage__person-wrap");
  const heroPhoto = heroStage.querySelector(".hero-stage__photo");

  /* Measured anchors (% of image container) from skin-tone pixel analysis of
     the photo: face/head skin cluster centers x=53.3% (bbox y 17.5-43.4%,
     hair sits above it), sunglasses dark-band centers (53.4%, 26.7%).
     These override arrow-tip anchoring for head and eyes. */
  const ANCHORS = {
    head: { x: 53.3, y: 20 },
    eyes: { x: 53.4, y: 26 },
    /* Arm oval matched to the reference screenshot bbox:
       left 16.31%, top 48.60%, w 28.19%, h 20.67% -> center (30.4, 58.9). */
    arm:  { x: 30.4, y: 58.9 },
  };

  /* Fine nudges (%, of the image container) for arrow-tip-anchored parts.
     x: +right / -left, y: +down / -up. */
  const NUDGES = {
    heart:   { x: -10, y: -5 },
    arm:     { x: 3,  y: -10 },
    buttons: { x: -15, y: -13 },
  };

  const positionHotspots = () => {
    if (!personWrap) return;
    const wrapRect = personWrap.getBoundingClientRect();
    if (!wrapRect.width || !wrapRect.height) return;
    heroStage.querySelectorAll(".hero-hotspot").forEach((hotspot) => {
      const part = hotspot.dataset.part;
      const nudge = NUDGES[part] || { x: 0, y: 0 };
      const anchor = ANCHORS[part];
      let x;
      let y;
      if (anchor) {
        x = anchor.x + nudge.x;
        y = anchor.y + nudge.y;
      } else {
        const arrow = heroStage.querySelector(`.hero-annotation--${part} .hero-annotation__arrow`);
        if (!arrow) return;
        const tipX = parseFloat(arrow.dataset.tipX || "0.5");
        const tipY = parseFloat(arrow.dataset.tipY || "0.5");
        const arrowRect = arrow.getBoundingClientRect();
        x = ((arrowRect.left + arrowRect.width * tipX - wrapRect.left) / wrapRect.width) * 100 + nudge.x;
        y = ((arrowRect.top + arrowRect.height * tipY - wrapRect.top) / wrapRect.height) * 100 + nudge.y;
      }
      hotspot.style.left = `${x.toFixed(2)}%`;
      hotspot.style.top = `${y.toFixed(2)}%`;
      const circle = heroStage.querySelector(`.hero-circle--${part}`);
      if (circle) {
        circle.style.left = `${x.toFixed(2)}%`;
        circle.style.top = `${y.toFixed(2)}%`;
      }
    });
  };

  let positionRequested = false;
  const requestPosition = () => {
    if (positionRequested) return;
    positionRequested = true;
    window.requestAnimationFrame(() => {
      positionRequested = false;
      positionHotspots();
    });
  };

  positionHotspots();
  if (heroPhoto && !heroPhoto.complete) heroPhoto.addEventListener("load", requestPosition, { once: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(requestPosition);
  window.addEventListener("resize", requestPosition, { passive: true });
}

/* Manifesto letter reveal: the sentence starts grey, like an untouched
   placeholder, and letters switch to full ink one by one as the block rises
   through the lower half of the viewport. It is driven purely by scroll
   position, so scrolling back up returns the letters to grey. */
const litText = document.querySelector("[data-scroll-lit]");

if (litText) {
  const lines = Array.from(litText.querySelectorAll(".lit-line"));
  const characters = [];

  lines.forEach((line) => {
    const words = line.textContent.trim().split(/\s+/).filter(Boolean);
    line.textContent = "";
    words.forEach((word, index) => {
      const wordElement = document.createElement("span");
      wordElement.className = "lit-word";
      Array.from(word).forEach((character) => {
        const characterElement = document.createElement("span");
        characterElement.className = "lit-char";
        characterElement.textContent = character;
        wordElement.appendChild(characterElement);
        characters.push(characterElement);
      });
      line.appendChild(wordElement);
      if (index < words.length - 1) line.appendChild(document.createTextNode(" "));
    });
  });

  if (characters.length) {
    const clamp01 = (value) => Math.min(1, Math.max(0, value));
    let litCount = 0;
    let frameRequested = false;

    const applyLitCount = (count) => {
      if (count === litCount) return;
      const from = Math.min(litCount, count);
      const to = Math.max(litCount, count);
      for (let index = from; index < to; index += 1) {
        characters[index].classList.toggle("is-lit", index < count);
      }
      litCount = count;
    };

    const measure = () => {
      const viewportHeight = window.innerHeight || 1;
      const rect = litText.getBoundingClientRect();
      // 0 = the block is still below the fold, 1 = it has settled in the
      // upper third. The long span keeps the lighting slow and legible.
      const progress = clamp01((viewportHeight - rect.top) / (viewportHeight * 0.72));
      applyLitCount(Math.round(progress * characters.length));
    };

    const onScroll = () => {
      if (frameRequested) return;
      frameRequested = true;
      window.requestAnimationFrame(() => {
        frameRequested = false;
        measure();
      });
    };

    if (reducedMotion.matches) {
      applyLitCount(characters.length);
    } else {
      measure();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      reducedMotion.addEventListener("change", () => {
        if (reducedMotion.matches) applyLitCount(characters.length);
        else measure();
      });
    }
  }
}

})();
