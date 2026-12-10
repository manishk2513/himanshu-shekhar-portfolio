# Implementation Phases

## Phase 0 — Content and asset intake

**Status: Complete.** Reference captures, the asset structure, content inventory, and central project records are in place.

- Collect original logo, portrait, hero wallpaper, project screens, photography, resume PDF, case-study URLs, video URLs, and social links.
- Name and place every file using `docs/ASSET-GUIDE.md`.
- Confirm exact copy, role dates, metrics, NDA boundaries, and which projects have public detail pages.
- Produce optimized responsive image variants.

**Exit condition:** all site content has an approved source or an explicit placeholder.

## Phase 1 — Static foundation

**Status: Complete.** Four static page shells, shared styling layers, responsive navigation, theme persistence, and the Tailwind configuration are in place.

- Add page shells and shared header/footer markup.
- Add tokens, reset, typography, grid, base buttons, responsive rules, and accessibility scaffolding.
- Configure prefixed Tailwind build and optional Bootstrap JavaScript behavior.

**Exit condition:** four responsive pages navigate correctly with final structural sections and no visual polish expected yet.

## Phase 2 — Home and visual language

**Status: Complete.** The Home-page composition, project color panels, testimonial treatment, experience summary, tool treatment, interests, and contact field are now implemented with refined visual mockups and cropped authentic photography.

- Build the annotated hero, personal story, process columns, selected-work panels, AI list, testimonials, experience summary, interests, and contact field.
- Establish image framing, project accent-color patterns, and type rhythm.

**Exit condition:** Home matches the supplied composition at desktop and reads cleanly on mobile.

## Phase 3 — Work, About, and Resume

**Status: Complete.** Work now renders all six central project records with interactive media stages, NDA indicators, and film walkthroughs. About renders the career timeline and education. Resume renders experience, skills, and printable download routes.

- Build the data-driven work list and project rows.
- Build About narrative rows, timeline, and education.
- Build Resume summary, achievements, skill chips, and PDF download route.

**Exit condition:** all reference-page content is present and shares the same design system.

## Phase 4 — Interaction and motion

**Status: Complete.** The site now has scroll reveals, a subtle hero parallax effect, persistent theme selection, accessible mobile-nav escape handling, modal infrastructure for project media, and reduced-motion fallbacks.

- Add mobile navigation, active states, theme persistence, accessible video modal, hover states, section reveals, and subtle decorative motion.
- Add reduced-motion behavior and test all keyboard paths.

**Exit condition:** enhancements work without breaking the fully usable no-JavaScript baseline.

## Phase 5 — Visual QA and launch

**Status: Complete.** Visual QA, layout alignment, typography, responsive mobile header handling, zero-overflow hardening, asset validation, and production resume PDF generation are complete.

- Compared rendered desktop (1440px) and mobile (390px/504px) pages against reference screenshots.
- Generated and integrated clean branding assets (`favicon.svg`, `logo.svg`) and linked them across all pages.
- Built authentic SVG interface mockups for all 6 projects (Microsoft Store, Windows Developer Center NDA, Copilot Sports, SMS Organizer, Bing Travel Map, Bing Trip Planning NDA).
- Extracted and cropped clean authentic photography for Hero, About portrait, and Curiosity cafe scene.
- Added animated concentric typographic SVG ring system to the "Bring me a hard problem" section with full contact links (Phone, LinkedIn, Instagram, Resume PDF).
- Generated vector-text printable resume PDF (`assets/resume/himanshu-shekhar-resume.pdf`).
- Fixed mobile navigation header and actions flexbox, eliminating any viewport overflow or button clipping.
- Verified light and dark themes, focus styles, keyboard navigation, and modal escape behavior.
- Automated link verification: 219 links tested, 0 broken paths.

**Exit condition:** the site is visually faithful, responsive, accessible, and deployable as static files.

## Phase 6 — Generous Spacing System & "Built with AI" Page

**Status: Complete.** Refined breathing space (whitespace) across all containers, cards, and UI rectangles matching the reference layouts, and built the dedicated `ai.html` page using the exact same grid system, whitespace rules, and reference styling.

- Expanded core spacing tokens in `src/css/tokens.css` (`--space-4: 3rem`, `--space-5: 5rem`, `--space-6: 8rem`, `--space-7: 11rem`, `--space-8: 15rem`, `--radius-card: 2.25rem`, `--container: min(100% - 5rem, 1460px)`).
- Re-architected container cards, UI rectangle mockups, and section gaps across `index.html`, `work.html`, `about.html`, and `resume.html` with generous internal padding (40px–72px) and massive vertical breathing room.
- Built dedicated `ai.html` with `.ai-intro-grid`, `.ai-manifesto-card`, and responsive `.ai-grid` data-driven list.
- Built 5 high-fidelity vector interface mockups in `assets/projects/ai/` (`windows-app-trust.svg`, `craft-check.svg`, `developer-center-vibe-coded.svg`, `figma-to-storybook.svg`, `windows-xaml-skill.svg`).
- Wired `src/js/ai.js` to render the AI project portfolio dynamically from `src/js/data/site-data.js` with full lightbox modal preview integration.
- Updated cross-site navigation, mobile hamburger menu, and footer links across all pages (`index.html`, `work.html`, `about.html`, `resume.html`, `ai.html`) with active-state indicators.
- Verified visual fidelity in headless Chrome at 1440px desktop and 390px/504px mobile viewports: verified zero horizontal overflow, consistent visual hierarchy, and 0 broken links across 202 links and 236 asset references.

**Exit condition:** all 5 site pages share consistent generous whitespace hierarchy, responsive layouts, and zero-overflow behavior.

## Phase 7 — Production Readiness, 404 Experience & SEO/Metadata

**Status: Complete.** Built the branded 404 fallback page, configured standard crawl/index manifests, added comprehensive Open Graph/Twitter metadata across all HTML documents, and performed whole-site asset and link health audits.

- Built dedicated [404.html](file:///D:/portfolio-v4/404.html) with branded typographic hierarchy, actionable return buttons (`Back to Home`, `View Case Studies`, `Built with AI`), animated contact ring system, and responsive layout.
- Added `.error-actions` styling in `src/css/sections.css` with responsive button clustering.
- Created search crawler directives in [robots.txt](file:///D:/portfolio-v4/robots.txt) pointing to the canonical sitemap.
- Built standard [sitemap.xml](file:///D:/portfolio-v4/sitemap.xml) registering all primary portfolio pages (`index.html`, `work.html`, `ai.html`, `about.html`, `resume.html`).
- Enriched all HTML page headers with `theme-color`, Open Graph protocol (`og:type`, `og:title`, `og:description`, `og:image`), and Twitter summary card metadata.
- Automated link and asset health validation: 235 links and 272 asset references verified with 0 broken paths.

**Exit condition:** the website is fully hardened for production hosting, search indexing, social sharing, and fallback routing.

## Phase 8 — Deep Linking, Web App Manifest & Offline Experience (PWA)

**Status: Complete.** Enabled direct anchor deep linking across dynamically populated project rows, generated high-resolution raster icons for mobile homescreens, configured the Progressive Web App webmanifest, implemented a resilient service worker caching strategy, and verified offline fallback behavior.

- Integrated project slug element IDs (`id="${project.slug}"`) and hash-scroll execution in `src/js/work.js` and `src/js/ai.js`, allowing direct external links into individual projects (e.g. `work.html#microsoft-store`, `ai.html#windows-app-trust`).
- Generated high-resolution icons [icon-192.png](file:///D:/portfolio-v4/assets/branding/icon-192.png) and [icon-512.png](file:///D:/portfolio-v4/assets/branding/icon-512.png) from the official brand vector mark.
- Created [site.webmanifest](file:///D:/portfolio-v4/site.webmanifest) and wired `<link rel="manifest">` and `apple-touch-icon` across all 6 HTML documents.
- Created standalone [sw.js](file:///D:/portfolio-v4/sw.js) with cache-first static asset strategy, network-first document navigation with 404 cache fallback, and automatic cache invalidation on activation.
- Registered the service worker progressively in `src/js/shared.js`.
- Verified end-to-end link and asset health: 247 links and 284 asset paths verified with 0 errors.

**Exit condition:** the portfolio functions as a full Progressive Web App with deep link capability, homescreen installability, and offline reliability.

## Phase 9 — Deep-Dive Case Study System (static per-project pages)

**Status: Complete (superseded by Phase 11).** The original single-page `case-study.html` router was replaced by six static pages under `src/projects/`, generated from the central data model. Each page keeps the editorial layout, sticky table of contents, interactive vector mockups, decision cards, impact stat box, NDA notice, and circular “Next case study” link.

- Enriched [site-data.js](file:///D:/portfolio-v4/src/js/data/site-data.js) with structured `caseStudy` records for all 6 projects (Context/Opportunity, Core Challenge & Friction, Key Architectural Decisions with rationale, Proven Outcomes & Metrics, Tools & Methods).
- Built [case-study.html](file:///D:/portfolio-v4/case-study.html) and [case-study.js](file:///D:/portfolio-v4/src/js/case-study.js) with URL query parameter routing (`case-study.html?project=<slug>`), rendering deep editorial layouts, sticky table of contents, high-res interactive vector mockups, structured decision cards, and prominent impact stat boxes. *(Superseded: now `src/projects/<slug>.html`, generated by `scripts/build-case-studies.js`.)*
- Implemented an elegant Enterprise NDA Security Clearance banner and confidentiality disclosure for protected enterprise projects (`windows-developer-center` and `bing-trip-planning`).
- Built automated "Next Case Study" circular recommendation banners linking to consecutive projects.
- Linked case studies directly from [index.html](file:///D:/portfolio-v4/index.html) feature cards and [work.html](file:///D:/portfolio-v4/work.html) project titles and arrows.
- Added `case-study.html` and `src/js/case-study.js` to [sw.js](file:///D:/portfolio-v4/sw.js) cache and [sitemap.xml](file:///D:/portfolio-v4/sitemap.xml).
- Verified responsive layouts in headless Chrome across desktop (1440px) and mobile (390px): 0 horizontal overflow, 249 valid links, and 286 valid asset paths.

**Exit condition:** all 6 projects have full editorial deep-dive case studies accessible from anywhere on the site with zero broken paths.

## Phase 10 — Command Palette (⌘K) & Micro-Interactions (Keyboard Navigation, Toast Feedback)

**Status: Complete.** Built a full keyboard-accessible Command Palette (`⌘K` / `Ctrl+K`), an interactive search trigger in all headers, a non-intrusive toast notification component, automatic clipboard copy handlers, and updated the Progressive Web App cache.

- Created [toast.js](file:///D:/portfolio-v4/src/js/toast.js) and styled `.toast-container` and `.toast` in [components.css](file:///D:/portfolio-v4/src/css/components.css) and [responsive.css](file:///D:/portfolio-v4/src/css/responsive.css) with auto-dismissal, subtle elevation, and clipboard copy feedback on email clicks.
- Built [palette.js](file:///D:/portfolio-v4/src/js/palette.js) featuring real-time fuzzy filtering across all 5 primary pages, 6 deep-dive case studies, 5 AI prototypes, and instant actions (Theme Toggle, Email Copy, Resume Download, LinkedIn, Instagram).
- Implemented complete keyboard navigation (`ArrowUp`/`ArrowDown` cycling, `Enter` selection, `Escape` dismissal, `⌘K`/`Ctrl+K`/`/` triggers) with active state highlighting and scroll management.
- Integrated the `.search-trigger` button into `.header-actions` across all primary HTML documents ([index.html](file:///D:/portfolio-v4/index.html), [src/work.html](file:///D:/portfolio-v4/src/work.html), [src/ai.html](file:///D:/portfolio-v4/src/ai.html), [src/about.html](file:///D:/portfolio-v4/src/about.html), [src/resume.html](file:///D:/portfolio-v4/src/resume.html), the generated case studies, and [404.html](file:///D:/portfolio-v4/404.html)).
- Updated [sw.js](file:///D:/portfolio-v4/sw.js) precache list (`portfolio-v4-cache-v3`) with `toast.js` and `palette.js`.
- Verified headless Chrome behavior: verified filter execution, backdrop blur rendering, mobile breakpoint adaptation, and 0 broken links across 249 links and 300 asset references.

**Exit condition:** users can navigate, search, copy contact details, and trigger commands instantaneously from any page with keyboard shortcuts or click triggers.

## Phase 11 — Static Case Studies, Layout Normalization & Production Fixes

**Status: Complete.** Normalized the repository to the deployed layout, replaced the client-side case-study router with six generated static pages, restored no-JS content, and repaired the PWA, sitemap, manifest, branding, and search affordances.

- Moved main pages to `src/` (`work.html`, `ai.html`, `about.html`, `resume.html`) and kept case studies at `src/projects/<slug>.html`.
- Moved the 404 page to the repository root (`404.html`) so static hosts discover it, and rewrote its relative links for the root location.
- Added a guarded CommonJS export to `src/js/data/site-data.js`; built `scripts/build-case-studies.js` to generate all six case-study pages from the central data, including meta tags, NDA notices, contact field, and next-project links.
- Added `.case-study-interface-list` styles and a next-project teaser summary style in `src/css/sections.css`; fixed the dead `hero-desktop.png` reference to `himanshu-hero.png`.
- Added `scripts/build-static-fallbacks.js` and pre-rendered Work, About, Resume, and AI content into the HTML so the site remains readable without JavaScript.
- Added the command-palette search trigger to every header and collapsed the primary nav at 1080px to prevent crowding.
- Rewrote `sw.js` with a valid 48-entry precache list, `404.html` fallback, and `portfolio-v4-cache-v6`; fixed `palette.js` case-study URLs.
- Rebuilt `sitemap.xml` for the current page layout and rebranded `site.webmanifest` and `assets/branding/logo.svg` for Himanshu Shekhar.
- Updated PRD/TRD/content inventory/asset guide/design docs to match the deployed structure.

**Exit condition:** every internal link and asset resolves, all generated pages load correctly in headless Chrome, and the site installs/works as a static PWA from any host or `file://`.
