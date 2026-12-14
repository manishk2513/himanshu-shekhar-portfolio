(function () {
"use strict";

const timeline = document.querySelector("[data-experience-timeline]");
const educationList = document.querySelector("[data-education-list]");

/* The rows this file renders get their own reveal variants, and each render
   asks motion.js for another pass so the new nodes animate like the static
   ones they replaced. */
const timelineVariants = ["flip", "pop", "drop"];
const educationVariants = ["skew", "blur"];

if (timeline) {
  timeline.innerHTML = experience.map((item, index) => `
    <li class="timeline-item ${index === 0 ? "timeline-item--current" : ""}" data-reveal="${timelineVariants[index % timelineVariants.length]}">
      <time>${item.year}</time><span class="timeline-item__node" aria-hidden="true"></span>
      <div><h3>${item.company}</h3><p class="timeline-item__role">${item.role} <span>${item.period}</span></p><p>${item.summary}</p></div>
    </li>
  `).join("");
}

if (educationList) {
  educationList.innerHTML = education.map((item, index) => `
    <li data-reveal="${educationVariants[index % educationVariants.length]}"><strong>${item.degree}</strong><span>${item.institution}, ${item.period}</span></li>
  `).join("");
}

/* Typewriter headline: "Driven / by design / & empathy." is split into single
   characters and typed out one at a time, with a pause at each line break and
   a caret that keeps blinking once the line is complete. The characters remain
   in the document, so the heading keeps its final width from the first frame
   (no reflow) and screen readers still get the whole sentence. Reduced motion
   keeps the plain markup: nothing is split and nothing is hidden. */
const typeTarget = document.querySelector("[data-typewriter]");

if (typeTarget && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const plan = [];
  const nodes = Array.from(typeTarget.childNodes);
  typeTarget.textContent = "";

  nodes.forEach((node) => {
    if (node.nodeName === "BR") {
      typeTarget.appendChild(node);
      plan.push({ pause: 190 });
      return;
    }
    Array.from(node.textContent || "").forEach((character) => {
      const span = document.createElement("span");
      span.className = "type-char" + (character === " " ? " type-char--space" : "");
      span.textContent = character;
      typeTarget.appendChild(span);
      plan.push({ span, pause: character === " " ? 70 : 52 });
    });
  });

  const caret = document.createElement("span");
  caret.className = "type-caret";
  caret.setAttribute("aria-hidden", "true");
  typeTarget.appendChild(caret);

  let index = 0;
  const typeNext = () => {
    if (index >= plan.length) {
      caret.classList.add("type-caret--done");
      return;
    }
    const step = plan[index];
    index += 1;
    if (step.span) {
      step.span.classList.add("is-typed");
      /* The caret travels with the typing point instead of sitting at the end
         of the finished headline. */
      step.span.insertAdjacentElement("afterend", caret);
    }
    window.setTimeout(typeNext, step.pause);
  };

  window.setTimeout(typeNext, 280);
}

document.dispatchEvent(new Event("motion:refresh"));

})();
