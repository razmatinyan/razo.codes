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
| 2026-12-19 | `.gitattributes` forces lf line endings (`* text=auto eol=lf`) | `core.autocrlf=true` on windows would otherwise flip files to crlf |
| 2026-12-19 | works live at `/work/<slug>` (collection `works`, `content/works/`); personal projects are a separate section | works and personal projects are different things |
| 2026-12-19 | first works: Zeel AI Studio, Forrrow website, Sygen, Nuxt email module | owner selection; more later |
| 2026-12-19 | `simple-icons` allowed for brand and technology logos only; phosphor stays for ui icons | phosphor has no logos for nuxt, vue, typescript, etc. |
| 2026-12-19 | all raster site images are webp, produced by nuxt image; svgs are served as the original svg | owner request |
| 2026-12-19 | github contributions fetched at build time via the github graphql api, with a daily scheduled rebuild | static html, accurate counts, no client request |
| 2026-12-19 | contact shows email, phone, linkedin, github and instagram | owner request |
| 2026-12-19 | site says 6+ years of experience | owner request |
| 2026-12-19 | home page text lives in single-file nuxt content data collections (`profile`, `services`, `experience`, `ventures`, `projects`, `stack`) | edit content without touching components |
| 2026-12-19 | personal projects: Sygen and Nuxt email module; Forrrow shown separately as a co-founded venture | owner request |
| 2026-12-19 | nav: work, experience, projects, contact, scrolling to home page sections | owner approved |
| 2026-12-19 | github graph shows the last 12 months | owner request |
| 2026-12-19 | design reference kept in `docs/design/` (gitignored), not in `public/`; photo moved to `public/images/` | keep the reference out of the published site |
| 2026-12-19 | github contributions: prerendered at build, refreshed in the browser from `/api/github-contributions`, a small cloudflare worker with a one-hour edge cache | live data without rebuilds; nitro's cloudflare preset would force a d1 database for nuxt content |
| 2026-12-19 | home layout follows the reference: 40rem centered column with left labels, wide two-column work grid, fixed pill header | owner-provided reference |
| 2026-12-19 | body text is 16px (`text-base`); small meta text is 14px (`text-sm`) | owner request |
| 2026-12-19 | column 42rem, wide container 66rem | owner asked for a slightly wider layout |
| 2026-12-19 | no buttons in the intro; "Get in touch" call to action lives in the header | owner request |
| 2026-12-19 | nav hover and active share one gliding gsap indicator; active follows the section reached on scroll | owner request |
| 2026-12-19 | stack logos 24px in 48px tiles with instant tooltips | owner request |
| 2026-12-19 | every radius is 0.125rem (theme tokens and `--ui-radius`) | owner request |
| 2026-12-19 | header cta "Book a free call", separate from the nav, same height; cal.com link goes in `profile.booking` later | stronger call to action |
| 2026-12-19 | intro: no buttons, no availability badge; a contact sentence with inline icon links | owner request |
| 2026-12-19 | download cv is a document icon with the label below it, in the contact section | owner request |
| 2026-12-19 | toasts have no progress bar | owner request |
| 2026-12-19 | click sound on every button and link (kenney click-003, cc0) | owner request |
| 2026-12-19 | experience, ventures and projects share one row style: logo tile, name, subtitle, date or status on the right | owner-provided reference |
| 2026-12-19 | stack: php under backend; databases separate; each group is a title with logos below, violet on hover | owner request |
| 2026-12-19 | work types ordered full-time, remote, freelance | owner request |
| 2026-12-19 | all radius tokens point to `--ui-radius`, the single radius control | editing `--ui-radius` must change every radius |
| 2026-12-19 | header cta back inside the nav pill | owner request |
| 2026-12-19 | intro contact links are underlined | owner request |
| 2026-12-19 | github section: titled "GitHub", last 26 weeks (replaces 12 months), fixed-size squares with 3px radius, dark hover tooltip, centered total | owner request |
| 2026-12-19 | github section shows contributions since April (replaces 26 weeks); tooltip clamped inside the section | owner request: smaller squares, no clipped tooltips |
| 2026-12-19 | github grid shows april to now, but the count stays the full-year total ("contributions in the last year") | owner correction |
| 2026-12-19 | cv link lives in the intro sentence (`{cv}`), opens the pdf in a new tab; removed from contact | owner request |
| 2026-12-19 | service titles are one line each | owner request |
| 2026-12-19 | services added to the nav; nav text is 14px below `sm` so five items fit on phones | owner added the item; 16px overflowed at 390px |
| 2026-12-19 | 3ds Max plugin listed as its own zeel platform entry (released nov 2026), after ai studio | owner request |
| 2026-12-19 | work types moved from services to the intro as "Currently open to full-time, remote and freelance work." | owner request |
| 2026-12-19 | contact section is a form (name, email, idea) instead of a contact list; full-width accent button with the owner's svg spinner while sending | owner request |
| 2026-12-19 | contact form sends through resend from the worker (`/api/contact`) | owner choice |
| 2026-12-19 | spam protection: cloudflare turnstile (`@nuxtjs/turnstile`, interaction-only, loaded when visible) plus a honeypot field | owner choice |
| 2026-12-19 | custom thumb-only scrollbar synced with lenis; native scrollbar hidden on fine pointers | native scrollbar drag lagged against smooth scroll |
| 2026-12-19 | contact emails sent from `noreply@razo.codes` to `contact@razo.codes`, received in the resend inbox (resend receiving, not cloudflare email routing) | owner reads mail in resend |
| 2026-12-19 | site shows `razmatinyan28@gmail.com` as the public email; contact form messages bcc it; no webhook forwarder for direct mail to `contact@razo.codes` | resend has no built-in forwarding |
| 2026-12-19 | form errors appear only after the first submit, then update live; native browser validation disabled | owner request |
| 2026-12-19 | required field asterisks are grey (`text-dimmed`), not red | owner request |
| 2026-12-19 | php listed under both languages and backend | owner request |
| 2026-12-19 | logos in `public/logos/`; zeel logo white to fit the dark theme; nuxt email module uses the nuxt simple-icons logo in nuxt green | owner request |
| 2026-12-19 | footer: grey line with bordered buttons in the middle: email (icon and address) then icon-only phone, linkedin, github, instagram, with tooltips; no copyright | owner-provided reference |
| 2026-12-19 | footer buttons and logos are grey, white on hover (no brand colors) | owner request |
| 2026-12-19 | footer has a "Resume / CV" button after email that opens the cv pdf in a new tab; all footer buttons share one height (36px), labels hide below `sm` | owner request |
| 2026-12-19 | `pnpm dev` sends real contact emails through a dev-only nitro handler that reuses the worker code; turnstile is skipped in dev | owner request |
| 2026-12-19 | contact sender and recipient are constants in `shared/utils/contact.ts` instead of wrangler vars | shared by the worker and the dev handler |
| 2026-12-19 | project and venture titles link out with the arrow next to the title, like experience: Sygen to its website, Nuxt email module to its GitHub repo (nuxt.com/modules/nuxt-email added to its links), Forrrow to byroose.razmatinyan28.workers.dev | owner request |
| 2026-12-19 | telegram contact (https://t.me/razocodes) after phone: in the hero reach sentence next to email and phone, and as a footer icon button | owner request |
| 2026-12-19 | below `sm`: header hidden; hero photo and entry logos (experience, projects, ventures) top-aligned; experience durations, project and venture statuses, and zeel platform launch/release dates hidden | owner request |
| 2026-12-19 | seo via the `@nuxtjs/seo` suite; og image and skew protection modules disabled; ai ready (`llms.txt`) enabled | owner choice; prefer nuxt modules |
| 2026-12-19 | social images are static files from the owner: `public/og.png` by default, optional `ogImage` per work, both 1200x630 | owner will design them |
| 2026-12-19 | json-ld: person (with email and phone) and website on every page, profile page on home, creative work and breadcrumbs (home > work > title) on work pages | owner choice |
| 2026-12-19 | home title stays `Razmik Matinyan · Senior software engineer`, no framework keywords | owner works with every stack, globally |
| 2026-12-19 | home meta description lives in `profile.seo.description`: "Razmik Matinyan, senior software engineer, builds production web platforms and AI products end to end. Open to full-time, remote and freelance work worldwide." | written for search; stack-agnostic; under 160 characters |
| 2026-12-19 | favicons from the new `logo.svg`: `favicon.ico` (16/32/48, transparent), `apple-touch-icon.png` and manifest icons (violet logo at 60% on `#09090b`), plus `site.webmanifest`; old `icon.svg` and `logo-color.svg` removed | owner request; ios and android need opaque raster icons |
| 2026-12-19 | default social image is `public/og.jpg` (owner design, "Your next product starts with me"), replacing `og.png` | owner provided the new image |
| 2026-12-20 | services add Web design, E-commerce and online stores, APIs and third-party integrations, Performance and SEO optimization (16 items, 8 per column) | owner request: equal columns |
| 2026-12-20 | text reveals line by line: `SplitText` line masks, each line rising from the bottom and un-blurring, on home and work pages | owner request |
| 2026-12-20 | reveals play once when they enter the viewport (top at 85%); the intro plays on load | owner choice |
| 2026-12-20 | work cards rise 40px and un-blur, staggered 0.12s; card text moves with the card instead of splitting | owner choice |
| 2026-12-20 | stack, GitHub and contact sections are not animated | owner request |
| 2026-12-20 | `SplitText` registered globally in the gsap plugin instead of loaded lazily | every page uses it |
| 2026-12-20 | line reveals drop the masks: lines rise, fade and un-blur, faster (0.6s, 0.04s apart) and overlapping; cards 0.8s, 0.08s apart | owner request |
| 2026-12-20 | intro photo reveals with the intro text (rise, fade, un-blur) | owner request |
| 2026-12-20 | reveals slowed to lines 0.9s, 0.06s apart; items and cards 1s, 0.1s apart; easing stays `power3.out` | owner: 0.6s felt too fast |
| 2026-12-20 | experience, venture and project logo tiles reveal like the intro photo, just before their entry's text | owner request |
| 2026-12-20 | header pill reveals on load like every other item: rises 32px from below, fades in and un-blurs (1s, `power3.out`); plays once, not on page changes | owner request |
| 2026-12-20 | reveals limited to the header, the intro (photo and text) and the work section (label and cards); services, experience, ventures, projects and work pages are static; `blocks` mode removed | owner request |
