# decisions

A log of decisions agreed with the owner. Append new entries at the bottom.

| date | decision | reason |
| --- | --- | --- |
| 2026-12-18 | nuxt 4 with nuxt ui v4, content v3, image, fonts, icon, eslint | owner request; use nuxt modules wherever available |
| 2026-12-18 | fully static (ssg) with `nuxt generate`, hosted on cloudflare workers static assets | no dynamic content; content needs no runtime database |
| 2026-12-18 | old `index.html` removed; `public/` assets kept | old site no longer needed |
| 2026-12-18 | accent `violet`, neutral `zinc` | violet/purple accent requested; zinc pairs with violet on dark |
| 2026-12-18 | dark-only: color mode module disabled, `dark` class on `<html>` | light mode will not exist |
| 2026-12-18 | inter is the only font, via `@nuxt/fonts` | owner request |
| 2026-12-18 | phosphor icons only, including nuxt ui internal icons | owner request; single icon set |
| 2026-12-18 | lenis via the official `lenis/nuxt` module; gsap via a custom client plugin and `useGsap` composable | no maintained gsap nuxt module exists |
| 2026-12-18 | page transitions via `NuxtPage :transition` with gsap js hooks | full control for the project page transition |
| 2026-12-18 | `@nuxt/eslint` with stylistic rules is the formatter; no prettier | one tool for lint and format |
| 2026-12-18 | no tests, ever | owner decision |
| 2026-12-18 | llms reference files live in `docs/llms/`, gitignored | keep about 8.8mb out of the repo |
| 2026-12-18 | typescript pinned to `~6.0` | typescript 7 is not yet supported by vue-tsc and typescript-eslint |
| 2026-12-18 | nuxt content uses the native `node:sqlite` connector | avoids `better-sqlite3` native builds |
| 2026-12-18 | text rule clarified: no all-caps text; sentence case (text starts with an uppercase letter) | owner clarification |
| 2026-12-18 | `--font-mono` is also inter (affects prose code, pre, field, editor) | strict inter-only |
| 2026-12-18 | code style: tabs (width 4), single quotes, no semicolons, arrow parens as needed | matches owner's personal style |
| 2026-12-18 | eslint formats css too via `eslint-plugin-format`; workspace disables the prettier extension | ctrl+s must format consistently with `lint:fix` |
| 2026-12-18 | editor config targets zed (`.zed/settings.json`); vs code settings removed | owner uses zed only |
