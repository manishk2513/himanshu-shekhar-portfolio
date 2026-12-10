(function () {
"use strict";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const updateMotionPreference = () => {
  document.documentElement.dataset.motion = reducedMotion.matches ? "reduced" : "full";
};

updateMotionPreference();
reducedMotion.addEventListener("change", updateMotionPreference);

if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const revealTargets = document.querySelectorAll("main > section, .project-row, .feature-card, .quote, .ai-card");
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

const parallaxTarget = document.querySelector(".hero__art--desktop");

if (parallaxTarget && !reducedMotion.matches) {
  let frameRequested = false;

  const updateParallax = () => {
    const offset = Math.min(window.scrollY * 0.025, 18);
    parallaxTarget.style.setProperty("--hero-offset", `${offset}px`);
    frameRequested = false;
  };

  window.addEventListener("scroll", () => {
    if (frameRequested) return;
    frameRequested = true;
    window.requestAnimationFrame(updateParallax);
  }, { passive: true });
}

})();
