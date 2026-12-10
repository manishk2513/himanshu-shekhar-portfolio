// Injects pre-rendered fallback markup into the data-driven sections so the
// site still shows Work, About, Resume, and AI content when JavaScript is
// disabled. The runtime scripts replace this markup with identical output.
//
// Usage: node scripts/build-static-fallbacks.js

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const { projects, aiProjects, experience, education, skills } = require(
  path.join(ROOT, "src", "js", "data", "site-data.js")
);

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const staticBlock = (content) => `<!-- static-fallback:start -->\n${content}\n<!-- static-fallback:end -->`;

const replaceBlock = (file, blocks) => {
  const full = path.join(ROOT, file);
  let html = fs.readFileSync(full, "utf8");
  let index = 0;
  html = html.replace(/<!-- static-fallback:start -->[\s\S]*?<!-- static-fallback:end -->/g, () => {
    const next = blocks[index++];
    if (next === undefined) throw new Error(`More markers than blocks in ${file}`);
    return staticBlock(next);
  });
  if (index !== blocks.length) throw new Error(`Expected ${blocks.length} markers in ${file}, found ${index}`);
  fs.writeFileSync(full, html, "utf8");
  console.log(`updated ${file} (${blocks.length} block${blocks.length === 1 ? "" : "s"})`);
};

const projectMedia = (project) => {
  if (project.thumbnail) {
    return `<button class="project-row__media-trigger" type="button" data-modal-trigger data-modal-image="../${project.thumbnail}" data-modal-title="${escapeHtml(project.title)}" data-modal-alt="${escapeHtml(project.alt)}">
      <img src="../${project.thumbnail}" alt="${escapeHtml(project.alt)}" loading="lazy">
      <span class="visually-hidden">View ${escapeHtml(project.title)} interface</span>
    </button>`;
  }
  return `<div class="project-row__media-placeholder"><span>Approved project<br>media pending</span></div>`;
};

const workContent = `${projects.map((project) => `
    <article class="project-row project-row--${project.accent}" id="${project.slug}">
      <div class="project-row__media">${projectMedia(project)}</div>
      <div class="project-row__content">
        <div class="project-row__meta">
          <span>${escapeHtml(project.category)}</span>
          ${project.nda ? '<span class="nda-badge"><svg class="nda-badge__icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg> Under NDA</span>' : ""}
        </div>
        <h2><a class="project-row__title-link" href="../${project.caseStudyUrl}">${escapeHtml(project.title)}</a></h2>
        <p>${escapeHtml(project.summary)}</p>
        ${project.filmDuration ? `
          <button class="button button--film" type="button" data-modal-trigger data-modal-image="../${project.thumbnail}" data-modal-title="${escapeHtml(project.title)} — Design Walkthrough">
            <span class="film-play-icon" aria-hidden="true">▶</span>
            <span>Watch the film</span>
            <span class="film-duration">${escapeHtml(project.filmDuration)}</span>
          </button>
        ` : ""}
        <div class="project-row__details">
          <div>
            <span>My role</span>
            <strong>${escapeHtml(project.role)}</strong>
          </div>
          <div>
            <span>${escapeHtml(project.metricLabel)}</span>
            <strong>${escapeHtml(project.metricValue)}</strong>
          </div>
        </div>
        <a class="project-row__arrow" href="../${project.caseStudyUrl}" aria-label="Read ${escapeHtml(project.title)} case study">↗</a>
      </div>
    </article>`).join("")}
    <aside class="ai-promo">
      <div>
        <h2>Built with AI</h2>
        <p>Apps, tools and prototypes I built with AI in 2026 have their own page, apart from these case studies.</p>
        <a class="text-link" href="../src/ai.html">See what I built <span aria-hidden="true">↗</span></a>
      </div>
      <div class="ai-promo__cards" aria-hidden="true">
        <span></span><span></span><span></span><span></span><span></span>
      </div>
    </aside>`;

const aboutTimeline = experience
  .map(
    (item, index) => `
      <li class="timeline-item ${index === 0 ? "timeline-item--current" : ""}">
        <time>${escapeHtml(item.year)}</time><span class="timeline-item__node" aria-hidden="true"></span>
        <div><h3>${escapeHtml(item.company)}</h3><p class="timeline-item__role">${escapeHtml(item.role)} <span>${escapeHtml(item.period)}</span></p><p>${escapeHtml(item.summary)}</p></div>
      </li>`
  )
  .join("");

const educationList = education
  .map((item) => `<li><strong>${escapeHtml(item.degree)}</strong><span>${escapeHtml(item.institution)}, ${escapeHtml(item.period)}</span></li>`)
  .join("");

const resumeExperience = experience
  .map(
    (item) => `
      <article class="resume-role"><header><h3>${escapeHtml(item.company)}</h3><p>${escapeHtml(item.role)}</p><time>${escapeHtml(item.period)}</time></header><ul>${item.achievements.map((achievement) => `<li>${escapeHtml(achievement)}</li>`).join("")}</ul></article>`
  )
  .join("");

const skillsContent = skills
  .map(
    (group) => `<section><h3>${escapeHtml(group.group)}</h3><div class="skill-chips">${group.values.map((skill) => `<span>${escapeHtml(skill)}</span>`).join("")}</div></section>`
  )
  .join("");

const aiContent = aiProjects
  .map(
    (project) => `
    <article class="ai-card" id="${project.slug}">
      <div class="ai-card__media">
        <button class="ai-card__media-trigger" type="button" data-modal-trigger data-modal-image="../assets/projects/ai/${project.slug}.svg" data-modal-title="${escapeHtml(project.title)} — AI Exploration" data-modal-alt="${escapeHtml(project.title)} preview">
          <img src="../assets/projects/ai/${project.slug}.svg" alt="${escapeHtml(project.title)} preview" loading="lazy">
          <span class="visually-hidden">View ${escapeHtml(project.title)} preview</span>
        </button>
      </div>
      <div class="ai-card__content">
        <span class="ai-card__category">${escapeHtml(project.category)}</span>
        <h2>${escapeHtml(project.title)}</h2>
        <p class="ai-card__summary">${escapeHtml(project.summary)}</p>
        <div class="ai-card__stack">
          ${project.stack.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
        </div>
        <div class="ai-card__metric">
          <span>${escapeHtml(project.metricLabel)}</span>
          <strong>${escapeHtml(project.metricValue)}</strong>
        </div>
      </div>
    </article>`
  )
  .join("");

replaceBlock("src/work.html", [workContent]);
replaceBlock("src/about.html", [aboutTimeline, educationList]);
replaceBlock("src/resume.html", [resumeExperience, skillsContent, educationList]);
replaceBlock("src/ai.html", [aiContent]);
