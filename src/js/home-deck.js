/* ------------------------------------------------------------------
   Home — discipline stacks
   ------------------------------------------------------------------
   One 3D card stack per category. Each stack rolls independently with
   the wheel, a drag, the arrows or the keyboard. The wheel is only
   captured while the pointer is over a stack and while there is
   somewhere to roll, so the page scrolls normally at the edges.
   ------------------------------------------------------------------ */

(function () {
  "use strict";

  const stacks = Array.from(document.querySelectorAll("[data-discipline-stack]"));
  if (!stacks.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const pad = (value) => String(value).padStart(2, "0");

  stacks.forEach(initStack);

  function initStack(root) {
    const stage = root.querySelector("[data-stack-stage]");
    const cards = Array.from(root.querySelectorAll(".work-card"));
    const prevBtn = root.querySelector("[data-stack-prev]");
    const nextBtn = root.querySelector("[data-stack-next]");
    const nowEl = root.querySelector("[data-stack-now]");
    const totalEl = root.querySelector("[data-stack-total]");
    const progressEl = root.querySelector("[data-stack-progress]");
    const liveEl = root.querySelector("[data-stack-live]");

    const total = cards.length;
    if (!stage || !total) return;

    const titles = cards.map((card, index) => {
      const title = card.querySelector(".work-card__title");
      return title ? title.textContent.trim() : `Project ${index + 1}`;
    });

    let active = 0;
    let roll = 0;
    let target = 0;
    let raf = 0;
    let wheelAccum = 0;
    let wheelReset = 0;
    let dragStart = null;
    let suppressClick = false;

    function pose(slot) {
      if (slot < 0) {
        const p = Math.min(1, -slot);
        return {
          y: p * 22,
          z: p * 70,
          scale: 1 + p * 0.04,
          rotateX: -p * 6,
          opacity: Math.max(0, 1 - p * 1.2),
          zIndex: 1200 + Math.round(-slot * 10)
        };
      }

      return {
        y: -slot * 14,
        z: -slot * 90,
        scale: Math.max(0.82, 1 - slot * 0.035),
        rotateX: Math.min(slot, 4) * 1.2,
        opacity: slot > 3 ? 0 : Math.max(0, 1 - slot * 0.14),
        zIndex: 1000 - Math.round(slot * 10)
      };
    }

    function paint() {
      cards.forEach((card, index) => {
        const p = pose(index - roll);
        const front = index === active;

        card.style.transform =
          `translate3d(0, ${p.y.toFixed(2)}px, ${p.z.toFixed(2)}px) ` +
          `scale(${p.scale.toFixed(4)}) rotateX(${p.rotateX.toFixed(2)}deg)`;
        card.style.opacity = p.opacity.toFixed(3);
        card.style.zIndex = String(p.zIndex);
        card.classList.toggle("is-front", front);
        card.toggleAttribute("inert", !front);

        if (front) {
          card.removeAttribute("aria-hidden");
        } else {
          card.setAttribute("aria-hidden", "true");
        }

        const link = card.querySelector("a");
        if (link) link.tabIndex = front ? 0 : -1;
      });

      const percent = total > 1 ? ((roll + 1) / total) * 100 : 100;
      progressEl.style.width = `${percent}%`;
    }

    function setActive(index) {
      active = clamp(index, 0, total - 1);

      nowEl.textContent = pad(active + 1);
      prevBtn.disabled = active === 0;
      nextBtn.disabled = active === total - 1;

      if (liveEl) {
        liveEl.textContent = `Project ${active + 1} of ${total}: ${titles[active]}`;
      }
    }

    function settle() {
      const nearest = clamp(Math.round(roll), 0, total - 1);
      if (nearest !== active) setActive(nearest);
    }

    function animate() {
      const diff = target - roll;

      if (Math.abs(diff) < 0.001) {
        roll = target;
        paint();
        settle();
        raf = 0;
        return;
      }

      roll += diff * 0.16;
      paint();
      settle();
      raf = window.requestAnimationFrame(animate);
    }

    function start() {
      if (reduced) {
        roll = target;
        paint();
        settle();
        return;
      }
      if (!raf) raf = window.requestAnimationFrame(animate);
    }

    function goTo(index) {
      target = clamp(Math.round(index), 0, total - 1);
      start();
    }

    stage.addEventListener(
      "wheel",
      (event) => {
        const raw =
          Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
        if (!raw) return;

        const unit =
          event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
        const delta = raw * unit;
        const direction = Math.sign(delta);
        const atStart = target <= 0.0001;
        const atEnd = target >= total - 1 - 0.0001;

        /* Let the page take over at the boundaries. */
        if ((direction < 0 && atStart) || (direction > 0 && atEnd)) return;

        event.preventDefault();

        wheelAccum += delta;
        window.clearTimeout(wheelReset);
        wheelReset = window.setTimeout(() => {
          wheelAccum = 0;
        }, 180);

        if (Math.abs(wheelAccum) >= 60) {
          const step = Math.sign(wheelAccum);
          wheelAccum = 0;
          goTo(target + step);
        }
      },
      { passive: false }
    );

    stage.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      dragStart = event.clientX;
      suppressClick = false;
    });

    stage.addEventListener("pointerup", (event) => {
      if (dragStart === null) return;
      const distance = event.clientX - dragStart;
      dragStart = null;

      if (Math.abs(distance) > 40) {
        suppressClick = true;
        goTo(target + (distance < 0 ? 1 : -1));
      }
    });

    stage.addEventListener("pointercancel", () => {
      dragStart = null;
    });

    stage.addEventListener(
      "click",
      (event) => {
        if (!suppressClick) return;
        event.preventDefault();
        event.stopPropagation();
        suppressClick = false;
      },
      true
    );

    stage.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        goTo(target + 1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        goTo(target - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        goTo(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goTo(total - 1);
      }
    });

    prevBtn.addEventListener("click", () => goTo(target - 1));
    nextBtn.addEventListener("click", () => goTo(target + 1));

    totalEl.textContent = pad(total);
    paint();
    setActive(0);
  }
})();
