---
title: Sygen
description: Start from a brand color and get a complete, accessible UI color system for light and dark mode.
order: 3
category: Design tool
year: 2026
cover: /images/work/sygen/cover.png
ogImage: /images/work/sygen/og.png
stack:
  - Nuxt
  - Vue
  - TypeScript
  - Tailwind CSS
  - shadcn-vue
  - culori
links:
  - label: Website
    to: https://sygen.razmatinyan28.workers.dev/
  - label: GitHub
    to: https://github.com/razmatinyan/sygen.app
---

Sygen is a free color tool for developers and UI and product designers. It does one job for anyone building a product: a full color system for its UI, light and dark, in a format you can paste into code or Figma. You give it your brand color, and it gives you the rest. It isn't for print or fine art.

::work-images
:work-image{src="/images/work/sygen/01-hero.png" alt="Sygen home page with the headline turn one brand color into a complete design system, a brand color input and a preview of brand, neutral and status scales" wide}
::

## Problem

Most color tools, Coolors being the usual example, are mood board generators. They hand you five pretty swatches and stop there. Real UI work needs much more: a full 50 to 950 scale for every color instead of one hex per role, neutral grays tinted to match the brand, and status colors for success, warning, danger and info that stay recognizable but still harmonize with the brand.

On top of that come semantic tokens like `primary`, `background`, `border` and `ring` for both light and dark mode, text and background pairs that actually pass WCAG and APCA contrast, status colors that color-blind users can still tell apart, and output in the formats your stack uses. Sygen automates all of that from one input.

## Decisions

### One color in, a whole system out

The design system builder is the core of the product, and it runs as one pipeline: brand color, then scales for brand, neutral and status colors, then semantic tokens for light and dark, then a readability check with an automatic fix, then a UI preview, then export. You can add any number of extra brand colors and give them your own names.

::work-images
:work-image{src="/images/work/sygen/02-section.png" alt="Home page section one color in, a whole system out, with every scale from 50 to 950, brand-tinted neutrals and light and dark tokens" wide}
::

### See it on real UI

A scale of swatches doesn't tell you much until it's on a button. The builder applies your tokens to buttons, forms, alerts, charts and navigation, and you switch between light and dark to check both. A color-blindness simulator works on the preview and on the scales, and Sygen warns you when two status colors look alike.

::work-images
:work-image{src="/images/work/sygen/03-section.png" alt="Home page section see it on real UI before you ship it, with the builder preview showing buttons, a form, a revenue chart, alerts and an invoice list" wide}
::

### A builder you can share

Every color opens right where it is listed, with plain lightness, intensity and hue sliders. Neutral and status colors follow the brand, and you can tune how much of the brand hue the grays carry. The whole system lives in the URL, so any system can be shared, bookmarked or reopened later.

::work-images
:work-image{src="/images/work/sygen/06-builder.png" alt="Design system builder with a purple brand color, lightness, intensity and hue sliders, and the dark mode preview of buttons, alerts and a bar chart"}
:work-image{src="/images/work/sygen/07-tokens.png" alt="Builder scales view with brand, neutral, success, warning and danger scales from 50 to 950, each step with its value"}
::

Already have a theme? You can import CSS variables, a shadcn theme, W3C tokens JSON or a Tailwind config, then fix its contrast, add dark mode or fill in missing scales.

### Readable by default

The contrast checker shows the WCAG 2.2 ratio and the APCA Lc value side by side, with pass or fail for each criterion. When a pair fails, "make it pass" finds the closest color that passes, so you keep your color instead of starting over. The same check runs on every step of every scale.

::work-images
:work-image{src="/images/work/sygen/08-contrast.png" alt="Contrast checker with a WCAG 2.2 ratio, an APCA contrast value, pass and fail results, and the color vision menu with red-blind, green-blind, blue-blind and no color options" wide}
::

### Tools that stand on their own

Not everyone needs a full system. Each tool works on its own and has a "Use in builder" button:

- **Palette** starts from your color and offers six palette options, with locks, undo and starting colors for people with no color yet.
- **Scale** builds 50 to 950 shade scales for any number of colors, with a readability check on each step.
- **Contrast** checks a text and background pair and fixes it.
- **Convert** converts between HEX, RGB, HSL, HWB, OKLCH, OKLab, LCH, Lab and Display P3, and tells you when a value had to be gamut mapped.
- **Gradient** makes linear, radial or conic gradients with two to five stops, blended in OKLCH, OKLab or sRGB.
- **Image colors** extracts colors from an image and suggests a brand color, without the image ever leaving the browser.

::work-images
:work-image{src="/images/work/sygen/05-section.png" alt="Home page tool cards for palette, gradient, image, contrast and scale" wide}
::

::work-images
:work-image{src="/images/work/sygen/09-convert.png" alt="Color converter showing one blue in HEX, RGB, HSL, HWB, OKLCH, OKLab, LCH, Lab and Display P3, each with a copy button"}
:work-image{src="/images/work/sygen/10-image.png" alt="Image color extractor with an illustration, six extracted colors with their coverage, and a suggested brand color"}
::

Every color also has its own page at `/color/<hex>`, with shades, palettes, readable text pairs and links into the tools. These pages are generated for search, so people looking up a single color find their way into the builder. Saved systems stay in `localStorage`.

### Paste it where you already work

The same tokens are written four ways: Tailwind v4 with shadcn, plain CSS variables with `:root` and `.dark`, Figma variables as one JSON file per mode, and W3C design tokens. You can copy them or download the files.

::work-images
:work-image{src="/images/work/sygen/04-section.png" alt="Home page section paste it where you already work, listing Tailwind and shadcn, CSS variables, Figma variables and design tokens next to a tokens JSON file"}
:work-image{src="/images/work/sygen/11-export.png" alt="Export dialog with Tailwind and shadcn, CSS, Figma and design tokens tabs and a theme file of OKLCH brand and neutral scales"}
::

### Color math, not chance

Sygen works in OKLCH, so every step of a scale looks evenly spaced. Every output is gamut mapped instead of clipped, and the results are deterministic and seedable. Random generation is a last resort: it only helps people with no starting color, and it offers several options instead of one roll.

The color engine is framework free and built on `culori`, so it could later power a Figma plugin or a browser extension.

### Everything in the browser

Sygen runs entirely client side. There are no accounts, no AI features, no ads and no paywalls. The interface is quiet and neutral in the shadcn Maia style, so your colors are the content. It has dark and light mode, keyboard shortcuts and a command menu, and it targets WCAG AA.
