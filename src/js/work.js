(function () {
"use strict";

const projectList = document.querySelector("[data-project-list]");

/* The Work page reuses the home page card (.project-slide__link), so both
   pages stay one design. Cards are grouped by category, and each category has
   its own .project-stack, so the cards slide over one another inside a
   category only — a category never sticks across the next one. */
/* Full-card palette: cardColors gives the card a flat colour across the whole
   surface (poster well + copy) and, for the light colours, the ink tokens that
   keep the type readable on it. Falls back to the old tinted poster colour. */
const cardStyle = (project) => {
  const card = project.cardColors;
  if (card) {
    const vars = [`--poster-bg: ${card.bg}`, "--card-tint: 100%"];
    if (card.ink) vars.push(`--ink: ${card.ink}`);
    if (card.muted) vars.push(`--muted: ${card.muted}`);
    if (card.rule) vars.push(`--rule: ${card.rule}`);
    if (card.warm) vars.push(`--warm: ${card.warm}`);
    return ` style="${vars.join("; ")}"`;
  }
  return project.posterBg ? ` style="--poster-bg: ${project.posterBg}"` : "";
};

const projectCard = (project, index) => {
  /* Demo cards have no case study, so they render as a static card instead of
     a link and swap the call to action for a "Demo concept" note. */
  const isDemo = !project.caseStudyUrl;
  const tag = isDemo ? "div" : "a";
  const linkAttrs = isDemo
    ? ` class="project-slide__link project-slide__link--demo"`
    : ` class="project-slide__link" href="${url(project.caseStudyUrl)}"`;
  const label = isDemo
    ? ` aria-label="${project.title} — demo concept, no case study."`
    : ` aria-label="${project.title} — ${project.category}. Open case study."`;
  const tools = (project.caseStudy && project.caseStudy.tools) || project.tools || [];
  const cta = isDemo
    ? `<span class="project-slide__note">Demo concept <i aria-hidden="true">·</i> Illustration study</span>`
    : `<span class="project-slide__cta">View project <i aria-hidden="true">↗</i></span>`;
  return `
    <article class="project-stack__item" id="${project.slug}">
      <${tag}${linkAttrs}${cardStyle(project)}${label}>
        <span class="project-slide__media">
          <span class="project-slide__poster">
            <img src="${url(project.thumbnail)}" alt="" loading="lazy" decoding="async" width="1200" height="750">
          </span>
        </span>
        <span class="project-slide__body">
          <span class="project-slide__head">
            <span class="project-slide__chip">${project.category}</span>
            <span class="project-slide__index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
          </span>
          <strong class="project-slide__title">${project.title}</strong>
          <span class="project-slide__summary">${project.summary}</span>
          <span class="project-slide__meta">
            <span class="project-slide__meta-row"><span class="project-slide__meta-label">Role</span><strong class="project-slide__meta-value">${project.role}</strong></span>
            <span class="project-slide__meta-row"><span class="project-slide__meta-label">${project.metricLabel}</span><strong class="project-slide__meta-value">${project.metricValue}</strong></span>
            <span class="project-slide__meta-row"><span class="project-slide__meta-label">Tools</span><strong class="project-slide__meta-value">${tools.join(" · ")}</strong></span>
          </span>
          ${cta}
        </span>
      </${tag}>
    </article>`;
};

const allProjects = [...projects, ...(typeof demoProjects !== "undefined" ? demoProjects : [])];

const categoryProjects = (category) =>
  (category.projectSlugs || [])
    .map((slug) => allProjects.find((project) => project.slug === slug))
    .filter(Boolean);

const categorySection = (category, index) => {
  const items = categoryProjects(category);
  const count = items.length === 1 ? "1 project" : `${items.length} projects`;
  return `
    <section class="work-category" id="${category.slug}" aria-labelledby="${category.slug}-heading">
      <header class="work-category__head">
        <p class="eyebrow">0${index + 1} / Category</p>
        <h2 id="${category.slug}-heading">${category.title}</h2>
        <p class="work-category__blurb">${category.blurb}</p>
        <span class="work-category__count">${items.length ? count : "In progress"}</span>
      </header>
      ${
        items.length
          ? `<div class="project-stack">${items.map(projectCard).join("")}</div>`
          : `<div class="work-category__pending"><p>${category.pending}</p><a class="text-link" href="../index.html#contact">Ask for the work <span aria-hidden="true">↗</span></a></div>`
      }
    </section>`;
};

if (projectList) {
  projectList.innerHTML = `<div class="work-categories">${workCategories.map(categorySection).join("")}</div>`;

  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 100);
    }
  }
}

})();
