(function () {
"use strict";

const aiList = document.querySelector("[data-ai-project-list]");

if (aiList) {
  aiList.innerHTML = aiProjects.map((project) => `
    <article class="ai-card" id="${project.slug}">
      <div class="ai-card__media">
        <button class="ai-card__media-trigger" type="button" data-modal-trigger data-modal-image="${url(`assets/projects/ai/${project.slug}.svg`)}" data-modal-title="${project.title} — AI Exploration" data-modal-alt="${project.title} preview">
          <img src="${url(`assets/projects/ai/${project.slug}.svg`)}" alt="${project.title} preview" loading="lazy">
          <span class="visually-hidden">View ${project.title} preview</span>
        </button>
      </div>
      <div class="ai-card__content">
        <span class="ai-card__category">${project.category}</span>
        <h2>${project.title}</h2>
        <p class="ai-card__summary">${project.summary}</p>
        <div class="ai-card__stack">
          ${project.stack.map((item) => `<span>${item}</span>`).join("")}
        </div>
        <div class="ai-card__metric">
          <span>${project.metricLabel}</span>
          <strong>${project.metricValue}</strong>
        </div>
      </div>
    </article>
  `).join("");

  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 100);
    }
  }
}

})();
