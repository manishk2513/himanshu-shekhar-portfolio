import { projects } from "./data/site-data.js";

const params = new URLSearchParams(window.location.search);
const projectSlug = params.get("project") || "microsoft-store";

const projectIndex = projects.findIndex((p) => p.slug === projectSlug);
const project = projectIndex !== -1 ? projects[projectIndex] : projects[0];
const nextProject = projects[(projectIndex + 1) % projects.length];

if (project) {
  document.title = `${project.title} — Case Study · Himanshu Shekhar`;

  const container = document.querySelector("[data-case-study-root]");
  if (container) {
    const cs = project.caseStudy;

    container.innerHTML = `
      <section class="case-study-hero section-shell">
        <p class="eyebrow">${project.category} · ${project.role}</p>
        <h1>${project.title}</h1>
        <p class="case-study-hero__headline">${cs.headline}</p>

        <div class="case-study-meta-grid">
          <div class="case-study-meta-item">
            <span>My Role</span>
            <strong>${project.role}</strong>
          </div>
          <div class="case-study-meta-item">
            <span>Primary Outcome</span>
            <strong>${project.metricValue}</strong>
            <small style="color:var(--muted); font-size:.85rem;">${project.metricLabel}</small>
          </div>
          <div class="case-study-meta-item">
            <span>Tools & Methods</span>
            <strong>${cs.tools.join(" · ")}</strong>
          </div>
          ${project.nda ? `
            <div class="case-study-meta-item">
              <span>Security Clearance</span>
              <strong style="color:var(--pink);">Enterprise NDA Protected</strong>
              <small style="color:var(--muted); font-size:.85rem;">Sanitized public disclosures</small>
            </div>
          ` : ""}
        </div>
      </section>

      <div class="section-shell">
        <div class="case-study-media-stage" style="background: var(--surface);">
          <button class="project-row__media-trigger" type="button" data-modal-trigger data-modal-image="${project.thumbnail}" data-modal-title="${project.title} — Interface Architecture" data-modal-alt="${project.alt}">
            <img src="${project.thumbnail}" alt="${project.alt}" loading="lazy">
            <span class="visually-hidden">View ${project.title} full-resolution interface</span>
          </button>
        </div>
      </div>

      <section class="case-study-narrative section-shell">
        <aside class="case-study-sidebar">
          <h3>Contents</h3>
          <ul class="case-study-toc">
            <li><a href="#context">01 / Context & Opportunity</a></li>
            <li><a href="#challenge">02 / The Core Tension</a></li>
            <li><a href="#decisions">03 / Key Design Interventions</a></li>
            <li><a href="#impact">04 / Measurable Impact</a></li>
          </ul>

          ${project.filmDuration ? `
            <div style="margin-top: 1.5rem;">
              <button class="button button--film" type="button" data-modal-trigger data-modal-image="${project.thumbnail}" data-modal-title="${project.title} — Design Walkthrough">
                <span class="film-play-icon" aria-hidden="true">▶</span>
                <span>Watch film (${project.filmDuration})</span>
              </button>
            </div>
          ` : ""}
        </aside>

        <div class="case-study-content">
          <article class="case-study-block" id="context">
            <p class="eyebrow">01 / Context</p>
            <h2>The Opportunity</h2>
            <p>${cs.overview}</p>
          </article>

          <article class="case-study-block" id="challenge">
            <p class="eyebrow">02 / The Challenge</p>
            <h2>Balancing Scale, Trust & Friction</h2>
            <p>${cs.challenge}</p>
          </article>

          <article class="case-study-block" id="decisions">
            <p class="eyebrow">03 / Key Decisions</p>
            <h2>How the System Was Redesigned</h2>
            <div class="case-study-decisions-grid">
              ${cs.decisions.map((d) => `
                <div class="decision-card">
                  <h3>${d.title}</h3>
                  <p>${d.desc}</p>
                </div>
              `).join("")}
            </div>
          </article>

          <article class="case-study-block" id="impact">
            <p class="eyebrow">04 / Impact</p>
            <h2>Proven Results</h2>
            <div class="case-study-impact-box">
              <div class="impact-stat">${project.metricValue}</div>
              <p>${cs.impact}</p>
            </div>
          </article>

          ${project.nda ? `
            <div class="case-study-nda-notice">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <div>
                <strong>Confidentiality & Non-Disclosure Notice</strong>
                <p>Specific proprietary telemetry, unreleased product features, and enterprise partner data have been generalized or omitted in compliance with Microsoft's Non-Disclosure Agreement. All metrics and methodologies shown have been approved for public professional portfolios.</p>
              </div>
            </div>
          ` : ""}
        </div>
      </section>

      <section class="section-shell">
        <a class="next-project-teaser" href="case-study.html?project=${nextProject.slug}">
          <div>
            <span class="next-project-teaser__label">Next Case Study</span>
            <h2>${nextProject.title}</h2>
            <p style="color:var(--muted); margin-top:.75rem; font-size:1.05rem;">${nextProject.summary}</p>
          </div>
          <span class="next-project-teaser__arrow" aria-hidden="true">↗</span>
        </a>
      </section>
    `;
  }
}
