# Asset Guide

The supplied screenshots are visual references in `screenshots/`; they are not ideal production assets because they contain page UI, text, and composited layout. Add original, separately licensed images to the folders below.

The current `assets/wallpaper/hero-fallback-from-reference.png` is an in-progress visual fallback extracted from a supplied reference screenshot. Replace it with `hero-desktop.webp` and `hero-mobile.webp` before launch.

```text
assets/
├── branding/
│   ├── logo.svg
│   └── favicon.svg
├── wallpaper/
│   ├── hero-desktop.webp
│   └── hero-mobile.webp
├── resume/
│   └── hardik-agarwal-resume.pdf
├── projects/
│   └── <project-slug>/
│       ├── cover.webp
│       ├── cover@2x.webp
│       ├── screen-01.webp
│       ├── screen-02.webp
│       └── film-poster.webp
├── photography/
│   ├── portrait-about.webp
│   └── <photo-name>.webp
└── icons/
```

Use lowercase kebab-case names. Keep each project’s images inside its own slug directory; do not put project media directly in `assets/projects/`. Place personal photography only in `assets/photography/`, even if a photograph later appears on the Home or About page.

Recommended project slugs: `microsoft-store`, `windows-developer-center`, `copilot-sports`, `sms-organizer`, `bing-travel-map`, and `bing-trip-planning`.
