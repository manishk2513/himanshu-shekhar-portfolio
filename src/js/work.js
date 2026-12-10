(function () {
"use strict";

const projectList = document.querySelector("[data-project-list]");

const projectMedia = (project) => {
  if (project.thumbnail) {
    return `<button class="project-row__media-trigger" type="button" data-modal-trigger data-modal-image="${url(project.thumbnail)}" data-modal-title="${project.title}" data-modal-alt="${project.alt}">
      <img src="${url(project.thumbnail)}" alt="${project.alt}" loading="lazy">
      <span class="visually-hidden">View ${project.title} interface</span>
    </button>`;
  }

  return `<div class="project-row__media-placeholder"><span>Approved project<br>media pending</span></div>`;
};

if (projectList) {
  projectList.innerHTML = `${projects.map((project) => `
    <article class="project-row project-row--${project.accent}" id="${project.slug}">
      <div class="project-row__media">${projectMedia(project)}</div>
      <div class="project-row__content">
        <div class="project-row__meta">
          <span>${project.category}</span>
          ${project.nda ? '<span class="nda-badge"><svg class="nda-badge__icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg> Under NDA</span>' : ""}
        </div>
        <h2><a class="project-row__title-link" href="${url(project.caseStudyUrl)}">${project.title}</a></h2>
        <p>${project.summary}</p>
        ${project.filmDuration ? `
          <button class="button button--film" type="button" data-modal-trigger data-modal-image="${url(project.thumbnail)}" data-modal-title="${project.title} — Design Walkthrough">
            <span class="film-play-icon" aria-hidden="true">▶</span>
            <span>Watch the film</span>
            <span class="film-duration">${project.filmDuration}</span>
          </button>
        ` : ""}
        <div class="project-row__details">
          <div>
            <span>My role</span>
            <strong>${project.role}</strong>
          </div>
          <div>
            <span>${project.metricLabel}</span>
            <strong>${project.metricValue}</strong>
          </div>
        </div>
        <a class="project-row__arrow" href="${url(project.caseStudyUrl)}" aria-label="Read ${project.title} case study">↗</a>
      </div>
    </article>
  `).join("")}
  <aside class="ai-promo">
    <div>
      <h2>Built with AI</h2>
      <p>Apps, tools and prototypes I built with AI in 2026 have their own page, apart from these case studies.</p>
      <a class="text-link" href="${url("src/ai.html")}">See what I built <span aria-hidden="true">↗</span></a>
    </div>
    <div class="ai-promo__cards" aria-hidden="true">
      <span></span><span></span><span></span><span></span><span></span>
    </div>
  </aside>`;

  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 100);
    }
  }
}

})();
