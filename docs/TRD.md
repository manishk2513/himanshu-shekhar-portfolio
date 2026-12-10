# Portfolio Website — Technical Requirements Document

## Architecture

The site is plain HTML, CSS, and JavaScript. Each page owns its semantic document structure; shared styling, data, navigation, footer, and interaction code live in dedicated files. Main pages live under `src/`, while per-project case studies live under `src/projects/` and are generated from the central data module.

```text
portfolio-v4/
├── index.html                 # Home
├── 404.html                   # Root 404 fallback (static hosts)
├── sw.js                      # Service worker
├── site.webmanifest           # PWA manifest
├── sitemap.xml
├── robots.txt
├── assets/
│   ├── branding/              # logo, favicon, app icons
│   ├── wallpaper/             # hero backgrounds and decorative textures
│   ├── resume/                # downloadable resume PDF
│   ├── projects/              # one directory per project
│   ├── boards/                # pending design-board thumbnails
│   ├── photography/           # personal photographs only
│   └── icons/                 # local SVG icons when needed
├── src/
│   ├── work.html
│   ├── ai.html
│   ├── about.html
│   ├── resume.html
│   ├── resume-print.html      # unlinked print view
│   ├── test-toggle.html       # unlinked QA harness
│   ├── projects/              # generated case-study pages
│   ├── css/
│   │   ├── tokens.css
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   ├── sections.css
│   │   └── responsive.css
│   └── js/
│       ├── paths.js           # base/url resolver
│       ├── data/site-data.js  # projects, AI, experience, education, skills
│       ├── shared.js
│       ├── navigation.js
│       ├── toast.js
│       ├── palette.js
│       ├── modal.js
│       ├── motion.js
│       ├── work.js
│       ├── ai.js
│       ├── about.js
│       └── resume.js
├── scripts/
│   ├── build-case-studies.js  # generates src/projects/<slug>.html
│   ├── build-static-fallbacks.js
│   └── board-thumbs.js        # pending board-project generator
└── docs/
```

## Technology choices

- **HTML5:** semantic landmarks, native links and buttons, meaningful heading structure.
- **CSS custom properties:** source of truth for colors, spacing, type scale, borders, radii, and transitions.
- **Vanilla JavaScript:** page rendering, active navigation, theme state, command palette, modal state, scroll effects, service worker registration, and progressive enhancement. No front-end framework or build step is required to serve the site.
- **Classic script tags:** files ship as small IIFEs loaded with `defer`; `site-data.js` also exposes a guarded CommonJS export so Node build scripts can read the same data.
- **Inline SVG:** icons and project mockups are hand-authored vectors; no icon library dependency.
- **DM Sans:** loaded from Google Fonts with local fallbacks.
- **Node build scripts (development only):** `scripts/build-case-studies.js` and `scripts/build-static-fallbacks.js` generate static HTML from the central data module. The deployed site does not depend on Node.

## Content model

`src/js/data/site-data.js` defines the shared content. Each project record contains:

```js
{
  slug, title, category, summary, role, metricLabel, metricValue,
  accent, nda, thumbnail, filmDuration, caseStudyUrl, alt,
  caseStudy: { headline, overview, challenge, decisions, interface, impact, tools }
}
```

The same module also exports `aiProjects`, `experience`, `education`, `skills`, and site metadata. Work and Home consume these records; `scripts/build-case-studies.js` renders one static page per project into `src/projects/`. Project-specific images remain in `assets/projects/<slug>/`.

## CSS responsibilities

| File | Responsibility |
| --- | --- |
| `tokens.css` | Design tokens only |
| `base.css` | Resets, typography defaults, accessibility, element defaults |
| `layout.css` | Containers, grids, headers, page rhythm |
| `components.css` | Buttons, badges, chips, media frames, cards, timeline items |
| `sections.css` | Hero, work rows, testimonials, contact field, page-specific sections |
| `responsive.css` | Breakpoint overrides and mobile composition |

## JavaScript responsibilities

- `paths.js`: resolves the site base (`data-base`) so links/assets work from root, `src/`, and `src/projects/`.
- `shared.js`: shared helpers, current year, service worker registration.
- `navigation.js`: active link state, mobile navigation, theme toggle, scroll position handling.
- `toast.js`: non-blocking toast feedback and clipboard copy.
- `palette.js`: command palette (Ctrl/⌘K) search across pages, case studies, AI projects, and actions.
- `modal.js`: lightbox/video focus trapping, close behavior, and escape-key support.
- `motion.js`: animation registration and reduced-motion fallback.
- `work.js` / `ai.js` / `about.js` / `resume.js`: page-specific rendering from the data module. Pre-rendered fallback markup remains in the HTML for no-JS support.

## Performance and accessibility implementation

- Use `<picture>` with AVIF/WebP/JPEG fallback for large images and `loading="lazy"` below the fold.
- Preserve image intrinsic aspect ratio to prevent layout shift.
- Use `aria-current="page"`, visible `:focus-visible` rings, skip links, and nonempty `alt` text for meaningful images.
- Mark decorative artwork `alt=""` and `aria-hidden="true"` when appropriate.
- Use CSS media queries for reduced motion; do not merely lower animation duration.
- Keep external assets version-pinned and use `defer` for scripts.

## Deployment

The build must work from any static host: GitHub Pages, Netlify, Vercel static output, or a standard web server. No server-side rendering, API routes, or environment variables are needed for the base site. `404.html` sits at the repository root so static hosts find it automatically. All links are relative, so the site also works when opened directly from `file://`.

To regenerate the data-driven pages after editing `src/js/data/site-data.js`:

```bash
node scripts/build-case-studies.js
node scripts/build-static-fallbacks.js
```
