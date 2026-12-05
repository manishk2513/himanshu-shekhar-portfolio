# Portfolio Website — Technical Requirements Document

## Architecture

The site is plain HTML, CSS, and JavaScript. Each page owns its semantic document structure; shared styling, data, navigation, footer, and interaction code live in dedicated files.

The “Built with AI” navigation item initially targets `index.html#built-with-ai`; it can become a separate static page later without changing the shared system.

```text
portfolio-v4/
├── index.html
├── work.html
├── about.html
├── resume.html
├── assets/
│   ├── branding/       # logo and identity files
│   ├── wallpaper/      # hero backgrounds and decorative textures
│   ├── resume/         # downloadable resume PDF
│   ├── projects/       # one directory per project
│   ├── photography/    # personal photographs only
│   └── icons/          # local SVG icons when needed
├── src/
│   ├── css/
│   │   ├── tokens.css
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   ├── sections.css
│   │   └── responsive.css
│   └── js/
│       ├── data/projects.js
│       ├── shared.js
│       ├── navigation.js
│       ├── motion.js
│       ├── modal.js
│       └── page-*.js
└── docs/
```

## Technology choices

- **HTML5:** semantic landmarks, native links and buttons, meaningful heading structure.
- **CSS custom properties:** source of truth for colors, spacing, type scale, borders, radii, and transitions.
- **Bootstrap 5 JavaScript:** optional accessible collapse and modal behavior. Its CSS is not required for the visual system.
- **Tailwind CSS:** compiled utilities with a `tw-` prefix, used only for small layout helpers where it speeds authoring. Site components remain in `src/css`; no unprefixed Tailwind classes are allowed.
- **Vanilla JavaScript:** page rendering, active navigation, theme state, modal state, scroll effects, and progressive enhancement.
- **GSAP + ScrollTrigger:** optional and loaded only for decorative entrance, parallax, or marquee effects. Motion is disabled or simplified for `prefers-reduced-motion`.
- **Lucide icons:** inline SVG or locally stored SVG icons, with accessible labels where meaningful.

Bootstrap and Tailwind are deliberately separated to avoid global-style collisions: Bootstrap provides behavior, Tailwind utilities are prefixed, and authored CSS controls the final visual design.

## Content model

`src/js/data/projects.js` exports project objects. Each record contains:

```js
{
  slug, title, category, summary, role, metricLabel, metricValue,
  accent, nda, thumbnail, images, videoUrl, caseStudyUrl, alt
}
```

Home selects featured records; Work renders the full list. Project-specific images remain in `assets/projects/<slug>/`.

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

- `shared.js`: mounts common header/footer and utility helpers.
- `navigation.js`: active link state, mobile navigation, theme toggle, scroll position handling.
- `motion.js`: animation registration and reduced-motion fallback.
- `modal.js`: video/lightbox focus trapping, close behavior, and escape-key support.
- `page-*.js`: only behavior unique to a page.

## Performance and accessibility implementation

- Use `<picture>` with AVIF/WebP/JPEG fallback for large images and `loading="lazy"` below the fold.
- Preserve image intrinsic aspect ratio to prevent layout shift.
- Use `aria-current="page"`, visible `:focus-visible` rings, skip links, and nonempty `alt` text for meaningful images.
- Mark decorative artwork `alt=""` and `aria-hidden="true"` when appropriate.
- Use CSS media queries for reduced motion; do not merely lower animation duration.
- Keep external assets version-pinned and use `defer` for scripts.

## Deployment

The build must work from any static host: GitHub Pages, Netlify, Vercel static output, or a standard web server. No server-side rendering, API routes, or environment variables are needed for the base site.
