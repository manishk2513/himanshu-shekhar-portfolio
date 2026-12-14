// Generates the six static case-study pages under src/projects/ from the
// central project data in src/js/data/site-data.js.
//
// Usage: node scripts/build-case-studies.js

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "src", "projects");
const { projects } = require(path.join(ROOT, "src", "js", "data", "site-data.js"));

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const nav = (pagePrefix) => `
      <nav class="primary-nav" id="primary-navigation" aria-label="Primary navigation">
        <a href="${pagePrefix}work.html" data-nav="work">Work</a>
        <a href="${pagePrefix}about.html" data-nav="about">About</a>
        <a href="${pagePrefix}resume.html" data-nav="resume">Resume</a>
        <a class="button button--light button--compact" href="#contact">Get in touch</a>
      </nav>`;

const header = (assetPrefix, pagePrefix, brandHref) => `
    <a class="skip-link" href="#main-content">Skip to content</a>
    <header class="site-header">
      <a class="brand" href="${brandHref}" aria-label="Himanshu Shekhar home">
        <img class="brand__logo" src="${assetPrefix}assets/branding/logo.png" alt="Himanshu Shekhar logo">
        <span class="brand__name">Himanshu Shekhar</span>
      </a>${nav(pagePrefix)}
      <div class="header-actions">
        <button class="search-trigger" type="button" data-palette-trigger aria-label="Search site (Ctrl+K)">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="16" y1="16" x2="21" y2="21"></line></svg>
          <span>Search</span>
          <kbd>⌘K</kbd>
        </button>
        <button class="theme-toggle" type="button" aria-label="Switch to light theme"><span aria-hidden="true">☼</span></button>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation" aria-label="Toggle navigation menu">
          <span></span><span></span>
        </button>
      </div>
    </header>`;

const footer = (pagePrefix) => `
    <footer class="site-footer">
      <p>© <span data-current-year>2026</span> Himanshu Shekhar · Jalandhar, Punjab, India</p>
      <nav aria-label="Footer navigation">
        <a href="${pagePrefix}work.html">Work</a>
        <a href="${pagePrefix}about.html">About</a>
        <a href="${pagePrefix}resume.html">Resume</a>
        <a href="#main-content">Back to top ↑</a>
      </nav>
    </footer>`;

const contactSection = (assetPrefix) => `
      <section class="contact-field" id="contact" aria-labelledby="contact-heading">
        <div class="contact-field__stage">
          <div class="contact-field__orbit" aria-hidden="true">
            <svg viewBox="0 0 1000 1000" class="contact-field__svg">
              <defs>
                <path id="ring-1-cs" d="M 500, 500 m -220, 0 a 220,220 0 1,1 440,0 a 220,220 0 1,1 -440,0"/>
                <path id="ring-2-cs" d="M 500, 500 m -325, 0 a 325,325 0 1,1 650,0 a 325,325 0 1,1 -650,0"/>
                <path id="ring-3-cs" d="M 500, 500 m -430, 0 a 430,430 0 1,1 860,0 a 430,430 0 1,1 -860,0"/>
              </defs>
              <circle cx="500" cy="500" r="170" fill="none" stroke="var(--rule)" stroke-width="1" stroke-dasharray="3 6"/>
              <circle cx="500" cy="500" r="275" fill="none" stroke="var(--rule)" stroke-width="1" stroke-dasharray="2 5"/>
              <circle cx="500" cy="500" r="380" fill="none" stroke="var(--rule)" stroke-width="1" stroke-dasharray="3 7"/>
              <circle cx="500" cy="500" r="485" fill="none" stroke="var(--rule)" stroke-width="1" stroke-dasharray="4 8"/>
              <text class="ring-text ring-text--inner">
                <textPath href="#ring-1-cs" startOffset="0%">
                  UI/UX DESIGNER / HIMANSHU SHEKHAR / UI/UX DESIGNER / HIMANSHU SHEKHAR /
                </textPath>
              </text>
              <text class="ring-text ring-text--mid">
                <textPath href="#ring-2-cs" startOffset="12%">
                  HIMANSHU SHEKHAR / UI/UX DESIGNER / HIMANSHU SHEKHAR / UI/UX DESIGNER / HIMANSHU SHEKHAR / UI/UX DESIGNER /
                </textPath>
              </text>
              <text class="ring-text ring-text--outer">
                <textPath href="#ring-3-cs" startOffset="24%">
                  PRODUCT DESIGNER / HIMANSHU SHEKHAR / PRODUCT DESIGNER / HIMANSHU SHEKHAR / PRODUCT DESIGNER / HIMANSHU SHEKHAR / PRODUCT DESIGNER /
                </textPath>
              </text>
            </svg>
          </div>
          <h2 id="contact-heading" class="contact-field__heading">Bring me a<br>hard problem.</h2>
          <a class="contact-orb" href="mailto:himanshusingh95266@gmail.com">Get in touch</a>
          <a class="contact-field__email" href="mailto:himanshusingh95266@gmail.com">himanshusingh95266@gmail.com</a>
          <div class="contact-field__links">
            <a href="tel:+916206560010">+91 62065 60010</a>
            <a href="https://www.linkedin.com/in/itshimanshushekhar" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href="https://www.instagram.com/itshimanshushekhar" target="_blank" rel="noopener noreferrer">Instagram <span aria-hidden="true">↗</span></a>
            <a href="${assetPrefix}assets/resume/Himanshu Shekhar – CV .pdf" download="Himanshu Shekhar – CV .pdf">Resume (PDF) <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>`;

const ndaNotice = `
            <div class="case-study-nda-notice">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <div>
                <strong>Confidentiality &amp; Non-Disclosure Notice</strong>
                <p>Specific proprietary telemetry, unreleased product features, and enterprise partner data have been generalized or omitted in compliance with Microsoft's Non-Disclosure Agreement. All metrics and methodologies shown have been approved for public professional portfolios.</p>
              </div>
            </div>`;

const renderPage = (project, nextProject) => {
  const cs = project.caseStudy;
  const assetPrefix = "../../";
  const pagePrefix = "../";
  const boardPartMarkup = (project.boardParts || [])
    .map(
      (part, i) => `\n          <img class="case-study-board__image" src="${assetPrefix}${part.src}" alt="${escapeHtml(project.alt)} — part ${i + 1} of ${project.boardParts.length}" width="${part.width}" height="${part.height}"${i === 0 ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"'} decoding="async">`
    )
    .join("");
  const board = project.boardParts && project.boardParts.length
    ? `
      <section class="case-study-board" id="board" aria-labelledby="board-heading">
        <div class="case-study-board__intro section-shell">
          <p class="eyebrow">06 / Full case study</p>
          <h2 id="board-heading">The complete board</h2>
          <p>The full case-study board is shown below inside a scrollable frame with comfortable spacing on either side. Scroll within the frame to move through the complete design story.</p>
        </div>
        <div class="case-study-board__images">${boardPartMarkup}
        </div>
      </section>`
    : "";

  return `<!doctype html>
<html lang="en" data-theme="dark">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="${escapeHtml(project.summary)}">
    <meta name="theme-color" content="#121312">
    <script>
      try {
        var storedTheme = localStorage.getItem("portfolio-theme");
        if (storedTheme === "light" || storedTheme === "dark") {
          document.documentElement.dataset.theme = storedTheme;
        }
      } catch (e) {}
    </script>
    <meta property="og:type" content="article">
    <meta property="og:title" content="${escapeHtml(project.title)} — Case Study · Himanshu Shekhar">
    <meta property="og:description" content="${escapeHtml(project.summary)}">
    <meta property="og:image" content="${assetPrefix}${project.thumbnail}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(project.title)} — Case Study · Himanshu Shekhar">
    <meta name="twitter:description" content="${escapeHtml(project.summary)}">
    <title>${escapeHtml(project.title)} — Case Study · Himanshu Shekhar</title>
    <link rel="icon" type="image/svg+xml" href="${assetPrefix}assets/branding/favicon.svg">
    <link rel="apple-touch-icon" href="${assetPrefix}assets/branding/icon-192.png">
    <link rel="manifest" href="${assetPrefix}site.webmanifest">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700;9..40,800;9..40,900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="${assetPrefix}src/css/tokens.css">
    <link rel="stylesheet" href="${assetPrefix}src/css/base.css">
    <link rel="stylesheet" href="${assetPrefix}src/css/layout.css">
    <link rel="stylesheet" href="${assetPrefix}src/css/components.css">
    <link rel="stylesheet" href="${assetPrefix}src/css/sections.css">
    <link rel="stylesheet" href="${assetPrefix}src/css/responsive.css">
  </head>
  <body data-base="${assetPrefix}" class="page page-case-study" data-page="work">
${header(assetPrefix, pagePrefix, assetPrefix + "index.html")}

    <main id="main-content">
      <section class="case-study-hero section-shell">
        <p class="eyebrow">${escapeHtml(project.category)}${project.nda ? " · Under NDA" : ""}</p>
        <h1>${escapeHtml(project.title)}</h1>
        <p class="case-study-hero__headline">${escapeHtml(cs.headline)}</p>

        <div class="case-study-meta-grid">
          <div class="case-study-meta-item">
            <span>My role</span>
            <strong>${escapeHtml(project.role)}</strong>
          </div>
          <div class="case-study-meta-item">
            <span>${escapeHtml(project.metricLabel)}</span>
            <strong>${escapeHtml(project.metricValue)}</strong>
          </div>
          <div class="case-study-meta-item">
            <span>Tools &amp; methods</span>
            <strong>${escapeHtml(cs.tools.join(" · "))}</strong>
          </div>
          ${project.nda ? `
          <div class="case-study-meta-item">
            <span>Security clearance</span>
            <strong>Enterprise NDA protected</strong>
          </div>` : ""}
        </div>
      </section>

      <section class="case-study-brief section-shell">
        <p class="eyebrow">01 / Context</p>
        <p class="case-study-brief__text">${escapeHtml(cs.overview)}</p>
        <div class="case-study-impact">
          <strong>${escapeHtml(project.metricValue)}</strong>
          <span>${escapeHtml(project.metricLabel)}</span>
        </div>
      </section>

      <section class="case-study-narrative section-shell">
        <aside class="case-study-sidebar">
          <h3>Contents</h3>
          <ul class="case-study-toc">
            <li><a href="#challenge">02 / The challenge</a></li>
            <li><a href="#decisions">03 / Key decisions</a></li>
            <li><a href="#interface">04 / Interface</a></li>
            <li><a href="#impact">05 / Impact</a></li>
            <li><a href="#board">06 / Full board</a></li>
          </ul>
        </aside>

        <div class="case-study-content">
          <article class="case-study-block" id="challenge">
            <p class="eyebrow">02 / The challenge</p>
            <h2>The friction worth solving</h2>
            <p>${escapeHtml(cs.challenge)}</p>
          </article>

          <article class="case-study-block" id="decisions">
            <p class="eyebrow">03 / Key decisions</p>
            <h2>The decisions that shaped it</h2>
            <div class="case-study-decisions-grid">
              ${cs.decisions.map((decision) => `
              <div class="decision-card">
                <h3>${escapeHtml(decision.title)}</h3>
                <p>${escapeHtml(decision.desc)}</p>
              </div>`).join("")}
            </div>
          </article>

          <article class="case-study-block" id="interface">
            <p class="eyebrow">04 / Interface</p>
            <h2>What changed in the product</h2>
            <ul class="case-study-interface-list">
              ${(cs.interface || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </article>

          <article class="case-study-block" id="impact">
            <p class="eyebrow">05 / Impact</p>
            <h2>What changed</h2>
            <div class="case-study-impact-box">
              <div class="impact-stat">${escapeHtml(project.metricValue)}</div>
              <p>${escapeHtml(cs.impact)}</p>
            </div>
          </article>

          ${project.nda ? ndaNotice : ""}
        </div>
      </section>
${board}

      <section class="section-shell">
        <a class="next-project-teaser" href="${nextProject.slug}.html">
          <div>
            <span class="next-project-teaser__label">Next case study <span class="next-project-teaser__chip">${escapeHtml(nextProject.category)}</span></span>
            <h2>${escapeHtml(nextProject.title)}</h2>
            <p>${escapeHtml(nextProject.summary)}</p>
            <span class="project-slide__meta next-project-teaser__meta">
              <span class="project-slide__meta-row"><span class="project-slide__meta-label">Role</span><strong class="project-slide__meta-value">${escapeHtml(nextProject.role)}</strong></span>
              <span class="project-slide__meta-row"><span class="project-slide__meta-label">${escapeHtml(nextProject.metricLabel)}</span><strong class="project-slide__meta-value">${escapeHtml(nextProject.metricValue)}</strong></span>
              <span class="project-slide__meta-row"><span class="project-slide__meta-label">Tools</span><strong class="project-slide__meta-value">${escapeHtml((nextProject.caseStudy && nextProject.caseStudy.tools || []).join(" · "))}</strong></span>
            </span>
          </div>
          <span class="next-project-teaser__arrow" aria-hidden="true">↗</span>
        </a>
      </section>

${contactSection(assetPrefix)}
    </main>
${footer(pagePrefix)}

    <script defer src="${assetPrefix}src/js/paths.js"></script>
    <script defer src="${assetPrefix}src/js/data/site-data.js"></script>
    <script defer src="${assetPrefix}src/js/shared.js"></script>
    <script defer src="${assetPrefix}src/js/navigation.js"></script>
    <script defer src="${assetPrefix}src/js/toast.js"></script>
    <script defer src="${assetPrefix}src/js/palette.js"></script>
    <script defer src="${assetPrefix}src/js/modal.js"></script>
    <script defer src="${assetPrefix}src/js/motion.js"></script>
    <script defer src="${assetPrefix}src/js/sketch-trail.js"></script>
    <script defer src="${assetPrefix}src/js/board-scroll.js"></script>
  </body>
</html>
`;
};

fs.mkdirSync(OUT_DIR, { recursive: true });

projects.forEach((project, index) => {
  const nextProject = projects[(index + 1) % projects.length];
  const file = path.join(OUT_DIR, `${project.slug}.html`);
  fs.writeFileSync(file, renderPage(project, nextProject), "utf8");
  console.log(`wrote ${path.relative(ROOT, file)}`);
});
