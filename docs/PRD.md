# Portfolio Website — Product Requirements Document

## 1. Product summary

Build a personal product-design portfolio that faithfully translates the supplied desktop screenshots into a fast, accessible static website. The site presents Himanshu Shekhar's work, design approach, career history, tools, and contact routes through five primary pages (Home, Work, Built with AI, About, and Resume) plus six per-project case studies.

The visual character is editorial and confident: an ink-black canvas, oversized off-white typography, thin rules, compact metadata, vivid project color blocks, and a recurring pink call to action.

## 2. Goals

- Recreate the composition, information hierarchy, color language, and motion personality visible in the screenshots.
- Make case studies and measurable outcomes easy for hiring managers and collaborators to scan.
- Make the portfolio simple to maintain: new projects, images, role details, and photography can be added without changing unrelated sections.
- Deliver a responsive, keyboard-accessible static site without React, Next.js, or TypeScript.

## 3. Audience

Primary: product-design hiring managers, design leaders, recruiters, and prospective collaborators.

Secondary: engineers, product managers, and people reviewing AI-assisted prototypes.

## 4. Pages and key content

| Page | Purpose | Required sections |
| --- | --- | --- |
| Home (`index.html`) | Establish identity and surface the strongest work | Hero, personal story, operating principles, selected work, AI work, testimonials, experience, tools, interests, contact CTA |
| Work (`src/work.html`) | Let visitors compare projects and open case studies | Intro, project index, NDA indicators, media, role, outcome metrics, Built with AI promo, contact CTA |
| Built with AI (`src/ai.html`) | Show AI-assisted apps, tools, and prototypes | Intro manifesto, AI project grid with lightbox previews, contact CTA |
| Case studies (`src/projects/<slug>.html`) | Tell the full story of one flagship project | Hero, context, challenge, key decisions, interface, impact, NDA notice, next case study |
| About (`src/about.html`) | Explain background and design philosophy | Hero portrait, four personal principles, career timeline, education, contact CTA |
| Resume (`src/resume.html`) | Provide an efficient, printable account of experience | Summary, download action, experience achievements, skills, education, contact CTA |

Initial featured projects: Microsoft Store, Windows Developer Center, Copilot Sports, SMS Organizer, Bing Travel Map, and Bing Trip Planning.

## 5. Functional requirements

- Shared desktop and mobile navigation with active-page state, a working theme toggle, and an obvious contact action.
- “Built with AI” is a standalone page (`src/ai.html`) with its own project grid and lightbox previews.
- Internal anchors and page links must work without JavaScript; JavaScript adds enhancement only.
- Project cards link to their case-study pages or intentionally marked placeholders until case studies are supplied.
- “Watch the film” opens an accessible video modal only where a video URL is available.
- Resume download points to `assets/resume/himanshu-shekhar-resume.pdf`.
- Contact links support email, telephone, LinkedIn, Instagram, and resume download.
- A back-to-top control appears in the footer and works by mouse, keyboard, and touch.
- Content is stored in one data module so shared project details do not diverge between Home and Work.

## 6. Quality requirements

- Responsive at 320px through large desktop widths; layouts reflow instead of horizontally scrolling.
- Meet WCAG 2.2 AA for text contrast, focus visibility, semantic landmarks, headings, form controls, and reduced-motion preference.
- Use optimized WebP/AVIF variants where suitable, with descriptive alternative text and explicit image dimensions.
- Keep first-load dependencies small. Decorative animation must not block reading or navigation.
- Support current evergreen Chrome, Edge, Firefox, and Safari.

## 7. Scope boundaries

This release is a static portfolio. It excludes authentication, CMS editing, analytics dashboards, a back end, and a contact form service. A visible email contact route replaces a form.

## 8. Acceptance criteria

- All five primary pages and all six case studies have corresponding responsive pages with the same section order and recognizable visual hierarchy.
- Navigation, contact routes, resume download, project links, and video actions operate correctly.
- Asset categories are isolated under `assets/`, with project media never mixed with photography or brand files.
- Replacing a project image or adding a project changes only its own asset directory and the central data record.
- No page depends on React, Next.js, or TypeScript.
