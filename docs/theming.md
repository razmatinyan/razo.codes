# theming

## dark only

The site has no light mode. The `@nuxtjs/color-mode` module is disabled (`ui.colorMode: false` in `nuxt.config.ts`), and the `dark` class is set statically on `<html>` through `app.head.htmlAttrs`, so nuxt ui always uses its dark css variables. `color-scheme: dark` is set in css and as a meta tag, so native ui (scrollbars, form controls) is also dark.

Never add `dark:` variants, light styles or color mode switches.

## colors

Configured in `app/app.config.ts`:

- `primary`: `violet` (accent)
- `neutral`: `zinc`

Use nuxt ui semantic tokens instead of raw palette classes: `text-primary`, `bg-default`, `bg-elevated`, `text-muted`, `text-highlighted`, `border-default`, and so on. Changing the accent later only requires editing `app.config.ts`.

## radius

Every radius on the site comes from one variable, `--ui-radius` in `main.css`. All `--radius-*` theme tokens (`xs` to `4xl`) are set to `var(--ui-radius)` instead of nuxt ui's default multiples, so `rounded-sm` through `rounded-4xl` and every nuxt ui component share the same radius. Change `--ui-radius` to change them all. Only `rounded-full` (the avatar photo) stays round.

## font

Inter is the only font. It is declared as `--font-sans` in `app/assets/css/main.css`, and `@nuxt/fonts` detects it, downloads it and self-hosts it at build time. Weights loaded: 400, 500, 600, 700 (`fonts.defaults` in `nuxt.config.ts`).

## icons

Two icon sets are bundled locally (no runtime requests to the iconify api):

- phosphor (`@iconify-json/ph`) for every ui icon
- simple-icons (`@iconify-json/simple-icons`) for brand and technology logos only (stack, social links), e.g. `i-simple-icons-nuxt`, browse at https://icones.js.org/collection/simple-icons

Phosphor:

- Usage: `<UIcon name="i-ph-arrow-right" />` or a component `icon` prop.
- Weights: regular `i-ph-x`, plus suffixes `-thin`, `-light`, `-bold`, `-fill`, `-duotone` (e.g. `i-ph-x-bold`).
- Nuxt ui's internal icons (chevrons, close, loading, ...) are remapped to phosphor in `app.config.ts` under `ui.icons`.
- Browse icons at https://icones.js.org/collection/ph.

## text case

Sentence case everywhere, never all-caps text. Nuxt UI `UKbd` applies `uppercase` by default and must be overridden with `normal-case`. See `RULES.md`.
