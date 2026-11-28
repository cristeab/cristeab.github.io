---
name: The RFC Field Sheet
description: A precise, approachable technical field sheet for a software engineer's work and writing.
colors:
  wayfinding-blue: "#375f82"
  cool-paper: "#f7f8f9"
  graphite: "#1e252b"
  slate-muted: "#626d75"
  quiet-rule: "#d8dfe4"
  white-surface: "#ffffff"
  field-border: "#aeb8bf"
  homepage-ivory: "#faf9f5"
  homepage-ink: "#141413"
  homepage-copy: "#3d3d3a"
  homepage-rule: "#d1cfc5"
  homepage-clay: "#ad5337"
  homepage-title-clay: "#d67553"
typography:
  display:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "clamp(42px, 5.4vw, 62px)"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.018em"
  headline:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "clamp(26px, 2.7vw, 32px)"
    fontWeight: 500
    lineHeight: 1.15
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.06em"
  navigation:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  sm: "7px"
  md: "12px"
  lg: "14px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
components:
  navigation-link:
    textColor: "{colors.wayfinding-blue}"
    typography: "{typography.navigation}"
    padding: "5px 0"
  homepage-navigation-link:
    textColor: "{colors.homepage-clay}"
    typography: "{typography.navigation}"
    padding: "5px 0"
  primary-button:
    backgroundColor: "{colors.homepage-clay}"
    textColor: "{colors.homepage-ivory}"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
    height: "46px"
  text-link:
    textColor: "{colors.homepage-clay}"
    rounded: "{rounded.sm}"
    padding: "7px 12px"
  email-field:
    backgroundColor: "{colors.homepage-ivory}"
    textColor: "{colors.homepage-ink}"
    rounded: "{rounded.sm}"
    padding: "10px 13px"
    height: "46px"
  homepage-project-preview:
    backgroundColor: "{colors.white-surface}"
    textColor: "{colors.homepage-ink}"
    rounded: "{rounded.lg}"
    padding: "12px"
  featured-release:
    backgroundColor: "{colors.white-surface}"
    textColor: "{colors.homepage-ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  archive-disclosure:
    textColor: "{colors.homepage-clay}"
    padding: "15px 0"
  homepage-title-highlight:
    textColor: "{colors.homepage-title-clay}"
    typography: "{typography.display}"
---

# Design System: The RFC Field Sheet

## Overview

**Creative North Star: "The RFC Field Sheet"**

This personal site treats professional work like a clear, well-kept technical record: editorial rather than corporate, structured rather than dashboard-like. Projects and Articles keep the cool paper ground, graphite reading text, quiet rules, and restrained blue wayfinding. The homepage adds a warm ivory and coral editorial treatment to its opening and featured release.

Bodoni Moda gives headings a human editorial voice; the homepage title uses an italic coral emphasis while keeping its original wording. A neutral sans-serif keeps longer descriptions comfortable to read. Small monospaced labels add the feel of a numbered field note. A softly elevated, replaceable project screenshot anchors the homepage opening, while the biography and links keep the experience personal and approachable.

**Key Characteristics:**
- Cool technical pages with a warm ivory and coral homepage opening.
- Editorial serif headings paired with practical sans-serif reading text.
- Numbered monospaced labels and clear, rule-separated information.
- A replaceable, fully contained project screenshot anchors the homepage opening.
- Sparse, softly elevated panels instead of repeated generic cards.

## Colors

The palette stays restrained: cool paper and blue support the Projects and Articles pages; warm ivory and coral distinguish the homepage opening and featured release.

### Primary
- **Wayfinding Blue:** Interactive links, active navigation, focus indication, and section labels on Projects and Articles.

### Secondary
- **Homepage Clay:** Homepage navigation, links, actions, and numbered section labels.
- **Homepage Title Clay:** Italic emphasis in the homepage title.

### Neutral
- **Cool Paper:** The page ground and form-field background.
- **Graphite:** Primary text and strong link-hover text.
- **Slate Muted:** Supporting descriptions, dates, and footer text.
- **Quiet Rule:** Dividers and subtle panel borders.
- **White Surface:** The project preview, featured release, and subscription panel.
- **Field Border:** The email input's visible boundary.
- **Homepage Ivory:** Homepage page ground and form-field background.
- **Homepage Ink:** Homepage primary text.
- **Homepage Copy:** Homepage supporting text.
- **Homepage Rule:** Homepage dividers and panel borders.

### Named Rules
**The Quiet Blue Rule.** Use blue to orient or invite action; keep large surfaces neutral.

**The Homepage Accent Rule.** Keep the warm ivory and coral treatment on the homepage; Projects and Articles retain the cool paper and blue palette.

## Typography

- **Display Font:** Bodoni Moda (with Georgia and serif fallbacks)
- **Body Font:** System sans-serif stack
- **Label/Mono Font:** System monospace stack

**Character:** Editorial display type gives the page distinction without making it feel formal or distant. The body face, compact labels, and tabular dates prioritize quick scanning and comfortable reading.

### Hierarchy
- **Display:** Medium weight, responsive 42–62px, editorial leading; page and section openings. The homepage title emphasizes one word in italic coral.
- **Headline:** Medium weight, responsive 26–32px; featured release and section headings.
- **Body:** Regular 16px with 1.65 line-height; descriptions and biography, generally kept near a 72-character measure.
- **Label:** 11–12px monospace, lightly tracked; numbered sections, dates, and compact wayfinding.

### Named Rules
**The Two-Voice Rule.** Reserve the serif for display hierarchy; keep reading text and functional labels in sans-serif or monospace.

## Layout

Use a centered content frame capped at 1100px, with 24px side gutters on larger screens and 18px on narrow screens. Long descriptions stay near a 72ch measure. The opening pairs a concise introduction with a compact project preview: only the project title sits below its contained thumbnail, and activating it opens the full-size screenshot in an in-page dialog. The latest release follows as the primary feature, with the archive and supporting collections below.

At 820px, the opening, release, and subscription layouts become single-column. At 620px, navigation stacks beneath the identity, the compact preview remains visible below the introduction, release dates stack with their heading, and collections and form controls use a single column. Keep the thumbnail contained so it can be replaced without cropping or layout changes. The image-only dialog fits the viewport and closes with Escape or a backdrop click. Preserve generous vertical separation and use thin rules instead of extra containers to group reading content. Keep the warm homepage palette scoped to the home route.

## Elevation & Depth

Depth is restrained and structural: neutral rules define most sections, while a single soft shadow lifts the project preview, featured release, and subscription panel above the paper ground.

### Shadow Vocabulary
- **Ambient Panel:** `0 10px 26px rgb(30 37 43 / 8%)`; use only on the key white reference panels.
- **Homepage Panel:** `0 12px 32px rgb(20 20 19 / 10%)`; use for the homepage's project preview, featured-release, and subscription panels.

### Named Rules
**The Selective Lift Rule.** Do not add shadows to ordinary lists, archive rows, or text sections.

## Shapes

Use subtle rounded rectangles for the few elevated panels and smaller radii for controls. Keep collection lists, archive rows, and reading sections square-edged and separated by quiet rules. Borders are thin and low-contrast except for form controls, which need a clear boundary.

## Components

### Buttons
- **Primary:** The homepage subscription action uses the clay accent, a compact 7px radius, and a 46px minimum height.
- **Text action:** Homepage project actions are outlined clay links with compact padding, not oversized calls to action.
- **Hover / Focus:** Hover darkens the primary action; interactive elements use a visible 3px focus outline with offset.

### Cards / Containers
- **Project preview:** Compact white link card with an 88-by-128px contained thumbnail and only the project title beneath it. Activating the card opens only `assets/images/homepage-preview-full.png`, scaled to use the available viewport, in an in-page dialog. Replace the full-size image independently of `assets/images/homepage-preview.png`, which remains the thumbnail; update the image alt text and title in `README.md` if the new image shows different content.
- **Featured release:** White surface, 14px radius, subtle border and ambient shadow. Keep its section number, title, date, summary, and project action legible as one primary entry.
- **Subscription panel:** Reuse the featured panel's surface treatment; do not extend card styling to ordinary content.

### Inputs / Fields
- **Email field:** Paper-tinted background, clear gray border, compact 7px radius, and a 46px minimum height.
- **Focus:** Use the shared visible focus outline. Keep native email validation and browser behavior intact.

### Navigation
- **Style:** Compact sans-serif links sit opposite the portrait and identity on wide screens, then stack beneath them on narrow screens.
- **States:** Blue links on supporting pages and clay links on the homepage gain a thin underline on hover or when current; keep focus visible.

### Signature Component: Yearly Release Archive
- Use native `<details>` and `<summary>` for the expandable, year-grouped history.
- Keep dates in monospace and use rules rather than cards between entries.
- Animate the reveal gently, and disable motion when the visitor requests reduced motion.

## Do's and Don'ts

### Do:
- **Do** keep each route within its palette: cool paper and blue on Projects/Articles; warm ivory and coral on the homepage.
- **Do** use the route's accent for wayfinding and actions, and monospace for concise identifiers and dates.
- **Do** preserve the single featured-release panel and native expandable archive as the page's signature structure.
- **Do** respect responsive layouts, visible keyboard focus, native form validation, and reduced-motion preferences.

### Don't:
- **Don't** turn every project, article, or release into a repeated floating card.
- **Don't** use large saturated color fields, dashboard chrome, or decorative gradients.
- **Don't** mix the homepage's warm/coral treatment into Projects and Articles.
- **Don't** replace the native archive or invent content, claims, or destinations.
