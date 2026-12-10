# Portfolio Website — Design Specification

## Visual thesis

The screenshots use a dark editorial portfolio language: assertive geometric sans-serif display type, airy layout, carefully rationed color, and details that feel hand-crafted rather than corporate. The design should communicate clarity, confidence, and product craft.

## Design tokens

| Token | Intended value | Use |
| --- | --- | --- |
| Canvas | `#111111` / near-black | Main page background |
| Surface | `#171717` | Elevated dark panels and footer layers |
| Ink | `#F5F5F2` / off-white | Primary headings and controls |
| Muted ink | `#AAA9A5` | Body copy and metadata |
| Rule | `rgba(245,245,242,.16)` | Dividers and quiet outlines |
| Signal pink | `#F6537D` | Contact action, highlights, timeline bullet |
| Store crimson | `#B91F46` | Microsoft Store project panel |
| Developer lime | `#D4E95B` | Developer Center panel |
| Copilot blue | `#315BD3` | Copilot project panel |
| Travel green | `#216657` | Bing Travel Map panel |
| Travel orange | `#F3A64C` | Bing Trip Planning panel |

Exact colors can be sampled and tuned during visual QA, but every component must draw from named tokens rather than hard-coded repeated values.

## Typography

- Use a bold geometric sans-serif for display headings; choose a web-safe licensed font with a broad weight range.
- Use the same family or a companion sans-serif for body copy, with generous line height and restrained contrast.
- Desktop display headings range from roughly 72px to 180px depending on the page; clamp values for mobile.
- Headings are tightly tracked and heavy. Body copy is larger than typical UI copy and never crowded.
- Underlined text links and arrow glyphs signal navigation without extra decorative icons.

## Layout system

- Main content sits in a broad centered container with approximately 40–64px desktop side padding.
- The top navigation is short, full width, and separated from content by a hairline rule.
- Use a 12-column desktop grid; the main work row is usually 5 columns of media and 7 columns of content.
- Long pages rely on large vertical gaps. Rules organize dense information blocks.
- Section headings may deliberately exceed the readable text column to establish editorial pacing.
- On mobile, preserve order and hierarchy: media comes before project detail, and multi-column information becomes a single readable column.

## Component rules

### Navigation

The logo is a compact `hs.` monogram paired with a name. Links are quiet until active, where a fine underline appears. The primary contact action is an off-white rounded pill. The theme control is an icon button and the search control opens the command palette.

### Buttons and links

Buttons are either pill outlines, light solid pills, or the large solid pink circular contact button. Maintain a clear hover and keyboard focus state. External links use the northeast arrow character; downloads use a down arrow.

### Project rows

Each row has a colored, rounded media stage and a dark information column. The information column uses a small category label, very large title, compact description, optional film control, role, outcome label, outcome number, and right-aligned navigation arrow. Do not turn every row into a floating card; the divider is part of the composition.

### Tags and badges

Skills appear as compact rounded outline chips. The NDA badge includes a lock icon and muted outline. Both are visual metadata, never primary actions.

### Career timeline

Use year labels at left and roles at right, connected by a subtle vertical line. The current role receives the pink node; past roles use quiet outlined nodes.

### Testimonial cards

Cards stay dark with low-contrast borders. A small pink role label separates source from quote. Underlines and pink highlight strokes can emphasize selected excerpts without reducing readability.

### Contact field

The closing section uses concentric typographic rings around the central statement and pink circular button. It is an identity flourish, but content and links must remain readable if the rings or animation are unavailable.

## Motion direction

- Use a restrained 250–500ms ease-out for buttons, nav, card hover, and image reveal.
- Reveal sections on entering the viewport with opacity and short vertical movement only.
- Project media may have a slow, slight scale or parallax; never obscure content or cause motion sickness.
- Concentric contact rings may rotate extremely slowly, pausing under reduced-motion preferences.
- Honor `prefers-reduced-motion: reduce` by removing scroll-triggered motion and decorative rotation.

## Screenshot-to-page translation

| Reference | Elements to preserve |
| --- | --- |
| Home | Annotated portrait hero; large manifesto; three-part process; colorful selected-work panels; AI list; testimonials; interest section; contact field |
| Work | Huge page title; colored project-media stages; metadata, metrics, arrows; light AI panel |
| About | Two-column hero portrait; disciplined ruled narrative rows; timeline; education |
| Resume | Huge title; pink download pill; two-column achievement rows; skill chips; education |
