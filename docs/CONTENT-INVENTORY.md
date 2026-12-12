# Phase 0 — Content Inventory

> **Implementation note:** the original screenshots in `assets/reference/` were produced for a different designer (Hardik Agarwal). The live site now uses the approved content for **Himanshu Shekhar** from `src/js/data/site-data.js`. This document records the current production content; the reference screenshots remain for visual QA only.

## Current source material

| Reference | Resolution | Covers | Production use |
| --- | ---: | --- | --- |
| `assets/reference/home-reference.png` | 1611 × 13580 | Home page | Visual reference only |
| `assets/reference/work-reference.png` | 1617 × 5334 | Work page | Visual reference only |
| `assets/reference/about-reference.png` | 1595 × 4528 | About page | Visual reference only |
| `assets/reference/resume-reference.png` | 1602 × 4546 | Resume page | Visual reference only |

The reference captures are copied from `screenshots/` without modification. They must not become the site’s hero or project images: they contain composited text and page UI. They are kept locally so visual QA remains possible while the original assets are gathered.

`assets/wallpaper/hero-fallback-from-reference.png` is a temporary crop derived from the Home reference. It gives the in-progress Home hero a visual anchor and must be replaced by an approved original portrait before publication.

Removed: `assets/photography/portrait-about-fallback-from-reference.png` is no longer referenced by any page. Supply the original portrait under `assets/photography/` when available.

## Identity and contact content detected

| Field | Current value | Status |
| --- | --- | --- |
| Name | Himanshu Shekhar | Confirmed in `site-data.js` |
| Professional title | UI/UX Designer | Confirmed in `site-data.js` |
| Location | Jalandhar, Punjab, India | Confirmed in `site-data.js` |
| Email | himanshusingh95266@gmail.com | Confirmed in `site-data.js` |
| Phone | +91 62065 60010 | Confirmed in `site-data.js` |
| LinkedIn | https://www.linkedin.com/in/itshimanshushekhar | Confirmed in `site-data.js` |
| Instagram | https://www.instagram.com/itshimanshushekhar | Confirmed in `site-data.js` |
| Resume | `assets/resume/Himanshu Shekhar – CV .pdf` | Included |

## Page content detected

### Home

- Large portrait hero with annotated arrows and short design-principle statements.
- Intro story: customizing Windows as a child, followed by the connection to present Microsoft work.
- Process areas: Research, Design, and Build.
- Selected projects: Microsoft Store, Windows Developer Center, and Copilot Sports.
- Built with AI list: Windows App Trust, Craft Check, Developer Center vibe coded, Figma to Storybook, and Windows XAML skill.
- Testimonials, a condensed experience list, tools, personal interests, and a contact field.

### Work

- Six project rows: Microsoft Store, Windows Developer Center, Copilot Sports, SMS Organizer, Bing Travel Map, and Bing Trip Planning.
- Each project exposes a category, title, summary, role, and one high-value outcome metric.
- Windows Developer Center and Bing Trip Planning display NDA status.

### About

- Intro portrait, personal origin story, approach, values, and interests.
- Career timeline is rendered from `experience` in `src/js/data/site-data.js`.
- Education is rendered from `education` in `src/js/data/site-data.js`.

### Resume

- Professional profile, same contact routes, expanded achievement bullets, skills, and education.
- Skills grouped as Design, Research & Strategy, Tools & Software, and Technical.
- Printable view available at `src/resume-print.html` (unlinked).

## Required production assets

| Asset | Target location | Status | Notes |
| --- | --- | --- | --- |
| Logo SVG | `assets/branding/logo.svg` | Included | Text mark `hs.` + “Himanshu Shekhar”. |
| Favicon / app icons | `assets/branding/favicon.svg`, `icon-192.png`, `icon-512.png` | Included | Derived from the approved `S` mark. |
| Hero portrait | `assets/wallpaper/himanshu-hero.png` | Included | Used by the Home hero. |
| About portrait | `assets/wallpaper/himanshu-image.png` | Included | Used by the About hero. |
| Microsoft Store cover | `assets/projects/microsoft-store/cover.svg` | Included | Vector mockup. |
| Developer Center cover | `assets/projects/windows-developer-center/cover.svg` | Included | NDA-safe vector mockup. |
| Copilot Sports cover | `assets/projects/copilot-sports/cover.svg` | Included | Vector mockup. |
| SMS Organizer cover | `assets/projects/sms-organizer/cover.svg` | Included | Vector mockup. |
| Bing Travel Map cover | `assets/projects/bing-travel-map/cover.svg` | Included | Vector mockup. |
| Bing Trip Planning cover | `assets/projects/bing-trip-planning/cover.svg` | Included | Vector mockup. |
| AI project mockups | `assets/projects/ai/*.svg` | Included | Five interface explorations. |
| Resume PDF | `assets/resume/Himanshu Shekhar – CV .pdf` | Included | Public version. |
| Design-board thumbnails | `assets/boards/thumbs/*.jpg` | Pending | Six thumbnails exist, but the source boards and metadata have not been supplied. |

## Content decisions recorded for the build

- All project rows use the same central records in `src/js/data/site-data.js`.
- NDA work has an explicit `nda: true` field, which lets the UI show a badge and prevents accidental public linking.
- Video and external case-study URLs remain `null` until real URLs are supplied; the corresponding controls will be omitted rather than lead to broken pages.
- The current visual references are preserved under `assets/reference/` and excluded from ordinary project-media rendering.
