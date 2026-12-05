# Phase 0 — Content Inventory

## Current source material

| Reference | Resolution | Covers | Production use |
| --- | ---: | --- | --- |
| `assets/reference/home-reference.png` | 1611 × 13580 | Home page | Visual reference only |
| `assets/reference/work-reference.png` | 1617 × 5334 | Work page | Visual reference only |
| `assets/reference/about-reference.png` | 1595 × 4528 | About page | Visual reference only |
| `assets/reference/resume-reference.png` | 1602 × 4546 | Resume page | Visual reference only |

The reference captures are copied from `screenshots/` without modification. They must not become the site’s hero or project images: they contain composited text and page UI. They are kept locally so visual QA remains possible while the original assets are gathered.

`assets/wallpaper/hero-fallback-from-reference.png` is a temporary crop derived from the Home reference. It gives the in-progress Home hero a visual anchor and must be replaced by an approved original portrait before publication.

`assets/photography/portrait-about-fallback-from-reference.png` is a temporary crop derived from the About reference. It is used only until the original portrait is supplied.

## Identity and contact content detected

| Field | Current value | Status |
| --- | --- | --- |
| Name | Hardik Agarwal | Confirmed from screenshots |
| Professional title | Product designer at Microsoft | Confirmed from screenshots |
| Location | Hyderabad, India | Confirmed from screenshots |
| Email | madebyhardik@gmail.com | Confirmed from screenshots |
| Phone | +91 92055 38968 | Confirmed from screenshots |
| LinkedIn | Label is present | Exact URL required |
| Instagram | Label is present | Exact URL required |
| Resume | Resume PDF action is present | Original PDF required |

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
- Career timeline: Microsoft (2025–present), Microsoft x Tech Mahindra (2023–2025), and PlayShifu (2021–2023).
- Education: Master of Design at O P Jindal University; Interaction Design diploma at Pearl Academy; Bachelor of Arts at IGNOU.

### Resume

- Professional profile, same contact routes, expanded achievement bullets, skills, and education.
- Skills grouped as Design, Research, AI and code, and Tools.

## Required production assets

| Asset | Target location | Status | Notes |
| --- | --- | --- | --- |
| Logo SVG | `assets/branding/logo.svg` | Pending | The `ha.` mark may be recreated as text/SVG after approval. |
| Favicon SVG | `assets/branding/favicon.svg` | Pending | Can derive from approved logo. |
| Hero portrait | `assets/wallpaper/hero-desktop.webp` | Pending | Need original photo without copy or annotations. |
| Mobile hero | `assets/wallpaper/hero-mobile.webp` | Pending | Can be a dedicated crop of the approved hero. |
| About portrait | `assets/photography/portrait-about.webp` | Pending | Need original photo without screenshot UI. |
| Interest photograph | `assets/photography/interest-cafe.webp` | Pending | Photo visible in Home reference. |
| Microsoft Store images | `assets/projects/microsoft-store/` | Pending | Cover, screens, and film poster if applicable. |
| Developer Center images | `assets/projects/windows-developer-center/` | Pending | NDA-safe blurred or approved media. |
| Copilot Sports images | `assets/projects/copilot-sports/` | Pending | Cover and screen images. |
| SMS Organizer images | `assets/projects/sms-organizer/` | Pending | Cover and selected mobile screens. |
| Bing Travel Map images | `assets/projects/bing-travel-map/` | Pending | Cover and selected map screens. |
| Bing Trip Planning images | `assets/projects/bing-trip-planning/` | Pending | NDA-safe approved media. |
| Resume PDF | `assets/resume/hardik-agarwal-resume.pdf` | Pending | Must be the public version. |

## Content decisions recorded for the build

- All project rows use the same central records in `src/js/data/site-data.js`.
- NDA work has an explicit `nda: true` field, which lets the UI show a badge and prevents accidental public linking.
- Video and external case-study URLs remain `null` until real URLs are supplied; the corresponding controls will be omitted rather than lead to broken pages.
- The current visual references are preserved under `assets/reference/` and excluded from ordinary project-media rendering.
