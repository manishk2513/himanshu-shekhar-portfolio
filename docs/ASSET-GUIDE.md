# Asset Guide

The supplied screenshots are visual references in `screenshots/`; they are not ideal production assets because they contain page UI, text, and composited layout. Add original, separately licensed images to the folders below.

The current hero and portrait assets are production files under `assets/wallpaper/` (`himanshu-hero.png`, `himanshu-image.png`). Replace them with optimized WebP/AVIF variants when possible, keeping the same roles.

```text
assets/
├── branding/
│   ├── logo.svg
│   ├── favicon.svg
│   ├── icon-192.png
│   └── icon-512.png
├── wallpaper/
│   ├── himanshu-hero.png
│   └── himanshu-image.png
├── resume/
│   └── himanshu-shekhar-resume.pdf
├── projects/
│   ├── <project-slug>/
│   │   └── cover.svg
│   └── ai/
│       └── <ai-project-slug>.svg
├── boards/
│   └── thumbs/
│       └── <board-name>.jpg
├── photography/
│   └── <photo-name>.webp
└── icons/
```

Use lowercase kebab-case names. Keep each project’s images inside its own slug directory; do not put project media directly in `assets/projects/`. Place personal photography only in `assets/photography/`, even if a photograph later appears on the Home or About page.

Recommended project slugs: `microsoft-store`, `windows-developer-center`, `copilot-sports`, `sms-organizer`, `bing-travel-map`, and `bing-trip-planning`.
