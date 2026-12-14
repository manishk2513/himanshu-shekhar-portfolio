// Injects pre-rendered fallback markup into the data-driven sections so the
// site still shows Work, About, Resume, and AI content when JavaScript is
// disabled. The runtime scripts replace this markup with identical output.
//
// Usage: node scripts/build-static-fallbacks.js

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const { projects, aiProjects, demoProjects, workCategories, experience, education, skills } = require(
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

/* Mirrors projectCard() in src/js/work.js: the Work page uses the home page
   project card. */
const cardStyle = (project) => {
  const card = project.cardColors;
  if (!card) return project.posterBg ? ` style="--poster-bg: ${project.posterBg}"` : "";
  const vars = [`--poster-bg: ${card.bg}`, "--card-tint: 100%"];
  if (card.ink) vars.push(`--ink: ${card.ink}`);
  if (card.muted) vars.push(`--muted: ${card.muted}`);
  if (card.rule) vars.push(`--rule: ${card.rule}`);
  if (card.warm) vars.push(`--warm: ${card.warm}`);
  return ` style="${vars.join("; ")}"`;
};

const projectCard = (project, index) => {
  const isDemo = !project.caseStudyUrl;
  const tag = isDemo ? "div" : "a";
  const linkAttrs = isDemo
    ? ` class="project-slide__link project-slide__link--demo"`
    : ` class="project-slide__link" href="../${project.caseStudyUrl}"`;
  const label = isDemo
    ? ` aria-label="${escapeHtml(project.title)} — demo concept, no case study."`
    : ` aria-label="${escapeHtml(project.title)} — ${escapeHtml(project.category)}. Open case study."`;
  const tools = (project.caseStudy && project.caseStudy.tools) || project.tools || [];
  const cta = isDemo
    ? `<span class="project-slide__note">Demo concept <i aria-hidden="true">·</i> Illustration study</span>`
    : `<span class="project-slide__cta">View project <i aria-hidden="true">↗</i></span>`;
  return `
    <article class="project-stack__item" id="${project.slug}">
      <${tag}${linkAttrs}${cardStyle(project)}${label}>
        <span class="project-slide__media">
          <span class="project-slide__poster">
            <img src="../${project.thumbnail}" alt="" loading="lazy" decoding="async" width="1200" height="750">
          </span>
        </span>
        <span class="project-slide__body">
          <span class="project-slide__head">
            <span class="project-slide__chip">${escapeHtml(project.category)}</span>
            <span class="project-slide__index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
          </span>
          <strong class="project-slide__title">${escapeHtml(project.title)}</strong>
          <span class="project-slide__summary">${escapeHtml(project.summary)}</span>
          <span class="project-slide__meta">
            <span class="project-slide__meta-row"><span class="project-slide__meta-label">Role</span><strong class="project-slide__meta-value">${escapeHtml(project.role)}</strong></span>
            <span class="project-slide__meta-row"><span class="project-slide__meta-label">${escapeHtml(project.metricLabel)}</span><strong class="project-slide__meta-value">${escapeHtml(project.metricValue)}</strong></span>
            <span class="project-slide__meta-row"><span class="project-slide__meta-label">Tools</span><strong class="project-slide__meta-value">${escapeHtml(tools.join(" · "))}</strong></span>
          </span>
          ${cta}
        </span>
      </${tag}>
    </article>`;
};

const allProjects = [...projects, ...demoProjects];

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
        <h2 id="${category.slug}-heading">${escapeHtml(category.title)}</h2>
        <p class="work-category__blurb">${escapeHtml(category.blurb)}</p>
        <span class="work-category__count">${items.length ? count : "In progress"}</span>
      </header>
      ${
        items.length
          ? `<div class="project-stack">${items.map(projectCard).join("")}</div>`
          : `<div class="work-category__pending"><p>${escapeHtml(category.pending)}</p><a class="text-link" href="../index.html#contact">Ask for the work <span aria-hidden="true">↗</span></a></div>`
      }
    </section>`;
};

const workContent = `<div class="work-categories">${workCategories.map(categorySection).join("")}</div>`;

/* Mirrors the variants used by src/js/about.js so the no-JS markup animates
   the same way once motion.js takes over. */
const timelineVariants = ["flip", "pop", "drop"];
const educationVariants = ["skew", "blur"];

const aboutTimeline = experience
  .map(
    (item, index) => `
      <li class="timeline-item ${index === 0 ? "timeline-item--current" : ""}" data-reveal="${timelineVariants[index % timelineVariants.length]}">
        <time>${escapeHtml(item.year)}</time><span class="timeline-item__node" aria-hidden="true"></span>
        <div><h3>${escapeHtml(item.company)}</h3><p class="timeline-item__role">${escapeHtml(item.role)} <span>${escapeHtml(item.period)}</span></p><p>${escapeHtml(item.summary)}</p></div>
      </li>`
  )
  .join("");

const educationList = education
  .map(
    (item, index) =>
      `<li data-reveal="${educationVariants[index % educationVariants.length]}"><strong>${escapeHtml(item.degree)}</strong><span>${escapeHtml(item.institution)}, ${escapeHtml(item.period)}</span></li>`
  )
  .join("");

/* Mirrors the reveal variants in src/js/resume.js. */
const roleVariants = ["flip", "skew", "drop"];
const skillGroupVariants = ["tilt", "left", "right", "pop"];

const resumeExperience = experience
  .map(
    (item, index) => `
      <article class="resume-role" data-reveal="${roleVariants[index % roleVariants.length]}"><header><h3>${escapeHtml(item.company)}</h3><p>${escapeHtml(item.role)}</p><time>${escapeHtml(item.period)}</time></header><ul data-reveal-group="90">${item.achievements.map((achievement) => `<li data-reveal="rise">${escapeHtml(achievement)}</li>`).join("")}</ul></article>`
  )
  .join("");

const skillsContent = skills
  .map(
    (group, index) =>
      `<section data-reveal-group="70" data-reveal="${skillGroupVariants[index % skillGroupVariants.length]}"><h3>${escapeHtml(group.group)}</h3><div class="skill-chips" data-reveal="blur">${group.values
        .map((skill) => `<span>${escapeHtml(skill)}</span>`)
        .join("")}</div></section>`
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
