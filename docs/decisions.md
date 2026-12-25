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
| 2026-12-20 | work page body uses `## Problem`, `## Decisions`, `## Results` sections; results are optional | owner choice |
| 2026-12-20 | work page images are 3:2, placed inline in markdown with `::work-image{src alt}`; cover stays the top image | images sit next to the text they illustrate |
| 2026-12-20 | home work cards stay 4:3 for now; the owner will show how images get wrapped into cards | owner request |
| 2026-12-20 | clicking a work image opens a fullscreen `UModal` with a `UCarousel`: arrows, keys, swipe, counter and thumbnails; cover first, then inline images | owner choice; nuxt ui components instead of a lightbox library |
| 2026-12-20 | every work page ends with a full-width cta "Your next product starts with me" over a vue bits `GradientAscii` background (violet `#4c1d95`, `#7c3aed`, `#a78bfa`, `#ede9fe`, `horizon` shape, inter glyphs) | owner request |
| 2026-12-20 | cta button is the vue bits `SpecularButton` labelled "Book a free call": opens `profile.booking`, or the contact section when it is empty; it renders an `<a>` when given `to` | matches the header cta |
| 2026-12-20 | vue bits components adapted to the repo: no `className`/`style` props, inter instead of geist mono, eslint formatting | repo rules |
| 2026-12-20 | gallery slides show images uncropped at their own ratio; cover and inline images stay cropped to 3:2 | owner's first images are 16:9 and that is fine |
| 2026-12-20 | gallery image urls are prerendered with `prerenderRoutes`, since the modal is not in the static html | otherwise the slider images 404 on the static host |
| 2026-12-20 | work pages read like a blog: text and image groups alternate; image groups break out to the wide container with a different card pattern per section | owner request |
| 2026-12-20 | images sit inset and uncropped in dark cards (half 4:3, wide 7:3), replacing the 3:2 crop; the home work card uses the same inset style | owner-provided reference |
| 2026-12-20 | the cover is the home card image only; work pages no longer show it above the text | avoids showing the first image twice |
| 2026-12-20 | work images are named with their order and content (`01-home.jpg`) in `public/images/work/<slug>/` | no spaces in urls; readable order |
| 2026-12-20 | Zeel AI Studio work: first person case study, title "Zeel AI Studio", 13 images in the owner's order, cover `01-home.jpg` until a dedicated card image exists | owner request |
| 2026-12-20 | the product is called "Zeel AI Studio" everywhere (work page and experience), not "Zeel Project AI Studio" | owner request |
| 2026-12-20 | inset images are bigger: 5% padding inside the card (was 7% and 11%) | owner request |
| 2026-12-20 | slider shows a single 1920px webp per image and has no divider lines; image cards and thumbnails use the pointer cursor | owner request; a lone `sizes="100vw"` produced 1px images |
| 2026-12-20 | the work page cta is as wide as the wide container (bordered, rounded), not the full screen width | owner clarification |
| 2026-12-20 | slider has no thumbnails; the image fills the window from top to bottom and the counter and close button float over it | owner request |
| 2026-12-20 | `## Problem` is optional on work pages; Zeel AI Studio has none, its constraints open the first decision instead | owner request |
| 2026-12-20 | work pages have no back link | owner request |
| 2026-12-20 | header: a logo pill styled like the nav sits before it and links home; on the home page it scrolls to the top | owner request |
| 2026-12-20 | images in cards and the slider are rounded with the ui radius; they are centered with absolute positioning so the radius sits on the visible image | owner request |
| 2026-12-20 | Zeel AI Studio stack adds Three.js, GSAP, API and AI search by image and text | owner request |
| 2026-12-20 | prompt and notes files (`component-prompt.md`, `button-prompt.md`, `zeel-texts.md`) deleted | owner request |
| 2026-12-20 | work images (cards, home card, slider) are served as webp at quality 90 (`workImageQuality`) instead of the default 80; screenshots stay uncropped | owner request: sharper text in downscaled screenshots |
| 2026-12-20 | work cover is a designed 3:2 image (at least 2016px wide) shown above the work title at full container width, not inset; Zeel uses `zeel-cover.jpg` | owner request |
| 2026-12-20 | temporary: nuxt image default provider set to `none` in `nuxt.config.ts`, so every image is served as the original file (no webp, no resizing) while the owner compares quality; remove `provider: 'none'` to restore webp | owner request |
| 2026-12-20 | home work cards are 3:2 and filled edge to edge with the cover (replaces 4:3 and the inset style) | owner request |
| 2026-12-20 | images stay unconverted (`provider: 'none'`) for now; the owner prefers the original files over webp | owner request |
| 2026-12-20 | work screenshots are 2880x1800 png masters taken at 1440x900 with device pixel ratio 2; the site converts them to webp at quality 90 again (`provider: 'none'` removed) | owner provides pngs, the site does the conversion; sharp text in cards |
| 2026-12-20 | slider images are responsive (`sm:100vw lg:100vw xl:100vw`, up to 2560px) instead of a fixed 1920px | phones get small files, retina desktops get sharp slides |
| 2026-12-20 | `sizes` start with a numeric breakpoint (`320:90vw`), since a breakpoint-less first value becomes a 1px variant and nuxt image has no `xs` screen | correct srcset on phones |
| 2026-12-20 | work png masters stay in `public/`; `public/.assetsignore` keeps them out of the cloudflare upload (except `og.png` and `cover.png`), saving about 45mb per deploy | the build needs them; moving them with nuxt image `dir` would still copy them into the output |
| 2026-12-20 | each work folder uses fixed names `cover.png` and `og.png`; Zeel's cover renamed from `zeel-cover.png`, og image set to `og.png` | one ignore rule for every work; schema and og tags link to them directly |
| 2026-12-20 | clicking a home work card flies its cover to the work page cover with a gsap clone (not native view transitions); home fades out while it flies (1s, `power3.inOut`) and the work page header reveals during the flight | owner request; full control and same gsap loop |
| 2026-12-20 | cover flight only from card to work page; every other navigation, including back, keeps the fade | the reverse flight needs scroll restoration and is fragile |
| 2026-12-21 | the cover flight clone swaps to the work page cover's full-size source once it has decoded, instead of landing as the upscaled card image | the card image is about half the width of the work cover, so landing showed a visible sharpen |
| 2026-12-20 | work page header reveals: title and description as lines, details row and stack as items; content comes in with the page fade | owner choice |
| 2026-12-20 | the first paragraph of the work content also reveals as lines; the attribute is added to the markdown body in code, not written in content files | owner request; content files stay plain markdown |
| 2026-12-20 | the cta also ends the home page, after the contact section; renamed `WorkCta` to `AppCta` (`app/components/AppCta.vue`) since both pages share it | owner request |
| 2026-12-20 | cta title on two lines ("Your next product" / "starts with me"), `tracking-tight`, 56px (`gap-14`) between title and button | owner request |
| 2026-12-20 | cta title size `text-4xl` on phones, `sm:text-6xl` above (was `text-3xl` / `sm:text-5xl`) | owner request |
| 2026-12-20 | work "Forrrow website" replaced by "Forrrow Agency" (`content/works/forrrow-agency.md`, `/work/forrrow-agency`): category Agency, names both founders, links to the workers.dev preview for now, body written from the agency facts with no invented tech and no results section | owner request |
| 2026-12-20 | "Web design" added to the stack of Forrrow Agency and Zeel AI Studio | owner request |
| 2026-12-20 | Forrrow Agency page is written in third person naming Razmik Matinyan and Ruzan Darbinyan, not first person | owner request |
| 2026-12-20 | slider is infinite (`loop` on `UCarousel`): prev and next work on the first and last image | owner request |
| 2026-12-20 | below `sm`: header shows the logo pill at the left and a burger pill at the right; the burger opens a `UDropdownMenu` with the nav sections (active one highlighted) and "Book a free call" | owner request; replaces the hidden mobile header |
| 2026-12-20 | Sygen work written from the owner's notes: first person, problem and decisions sections, no results, 11 screenshots, cover and og image; stack adds shadcn-vue and culori | owner request |
| 2026-12-20 | notes file `forrrow-text.md` deleted | owner request; it should not be on github |
| 2026-12-21 | Nuxt email module work written from its github readme and source: first person, problem and decisions sections, no results, no screenshots; the body shows code blocks instead, with cover and og image | owner request |
| 2026-12-21 | code uses JetBrains Mono (`--font-mono`, weights 400 and 500); Inter stays the font for all other text (replaces `--font-mono` as Inter) | code in a proportional font loses its alignment |
| 2026-12-21 | code blocks stay in the text column, use nuxt ui's default `material-theme-palenight` colors, and map filename icons to simple-icons and phosphor in `ui.prose.codeIcon` | owner choice; vscode-icons is not bundled |
| 2026-12-21 | Nuxt email module work links: GitHub, Nuxt modules, npm, Demo | matches the projects section |
| 2026-12-21 | global error page (`app/error.vue`) inside the default layout: a card styled like the cta (violet `GradientAscii`) with the status code, "Page not found" (404) or "Something went wrong" (other errors), one line and a "Back to home" button; it reveals on load | owner choice |
| 2026-12-21 | error page sizes: status code `text-8xl` / `sm:text-[11rem]` with `leading-none`, title `text-3xl` / `sm:text-5xl`, 112px (`mt-28`) above the button | owner asked for a bigger code and title and more space before the button; 80px was not enough |
| 2026-12-21 | first home work card cover loads eagerly with `fetchpriority=high`, and Inter is preloaded (`fonts.families` `preload: true`) | pagespeed flagged the lcp image as lazy-loaded and the font as a late request in the critical chain |
| 2026-12-21 | `nitro.preset` pinned to `static` | cloudflare's build environment made nitro auto-select `cloudflare-module`, which broke `wrangler deploy` and forced d1 |
| 2026-12-21 | icon head links (`favicon.ico`, `logo.svg`, `apple-touch-icon.png`, `site.webmanifest`) get a `?v=2` query, bumped on every logo change | external sites and browsers kept showing the old logo from cache |
| 2026-12-21 | hovering a home work card (mouse only, not under reduced motion) scales the cover to 0.96 and fades it out (0.5s) while the work's body screenshots cross-fade in the card, inset 5% and uncropped like the work page image cards, 1.5s per image, looping; images come from the body `work-image` nodes automatically, so Nuxt email (no screenshots) does nothing; slide images load only on first hover, one ahead | owner request; `Let's try` experiment |
| 2026-12-21 | Load Google Tag Manager (`GTM-TCK7S8JW`) through `@nuxt/scripts` in production only. Manage GA4 in Tag Manager. | owner choice to exclude development traffic and reuse the existing container |
| 2026-12-24 | blog: a `blog` page collection (`content/blog/*.md`), an index at `/blog` and posts at `/blog/<slug>` laid out like work pages | owner request |
| 2026-12-24 | blog images use `::blog-images` / `:blog-image`: the same wide two-column grid as work, but each image is bare (rounded, natural ratio, no card or inset) and opens the shared gallery | owner choice |
| 2026-12-24 | blog frontmatter: title, description, date, draft, cover, ogImage, tags; post meta shows the date, a computed reading time and tags as badges | owner choice |
| 2026-12-24 | blog index: 3:2 cover cards in two columns with only the title under the cover; the cover flies into the post like work cards | owner choice |
| 2026-12-24 | "Blog" sits in the header nav before Contact as a page link to `/blog`, highlighted on the index and every post, also in the mobile menu | owner choice |
| 2026-12-24 | `/work` index page with the same `WorkCard` grid as home (shared `useWorks` query), a "Work" title and `AppCta`; the home Selected work section stays unchanged | owner request, to match `/blog` |
| 2026-12-24 | header "Work" is a page link to `/work`, highlighted on `/work` and every work page, no longer a scroll to the home section; work page breadcrumbs point to `/work` | owner choice |
| 2026-12-24 | `draft: true` posts render only in dev and are left out of production builds | owner choice |
| 2026-12-24 | first blog post: Nuxt AI starter, from the owner's article, with light seo edits (product name in the intro, a 150-character description, tags) and code blocks instead of screenshots; the readme's project tree is added as a code block | owner request |
| 2026-12-24 | the Nuxt AI starter demo gif is shown as a wide `blog-image` after the first command, copied into `public/images/blog/nuxt-ai-starter/demo.gif` instead of hotlinking raw.githubusercontent.com; gifs use the `none` image provider so they stay animated | owner request; the article asked for it |
| 2026-12-24 | the starter's 1280x640 social preview is the post's `og.png`; the owner provided a 2400x1600 `cover.png` | owner choice |
| 2026-12-24 | blog posts can set `links` (`{ label, to }[]`), shown as a "Links" column in the meta next to Published and Reading time, as underlined text links without an arrow (the intro link underline: 40% opacity, solid on hover); the Nuxt AI starter post links GitHub | owner choice; work pages keep text links with an arrow |
| 2026-12-24 | optional blog `coverLink` makes the post cover a link (new tab for external urls, labelled "Open <host>"), with no hover change; the Nuxt AI starter cover links to its GitHub repo | owner choice |
| 2026-12-24 | work and blog page covers use the `item` reveal; it is skipped when the cover arrives by the card cover flight | owner choice |
| 2026-12-24 | `public/.assetsignore` skips blog png masters too, except `og.png` and `cover.png` | same rule as work images |
| 2026-12-24 | home shows the four newest posts between GitHub and Contact using the shared `useBlogPosts` query and `BlogCard` grid with Selected Work’s reveal. The section hides when empty and links to `/blog` with “View all” when more than four posts exist | owner choice |
| 2026-12-24 | the GitHub grid shows the entire week containing April 1, starting on Sunday, with real March contributions and the same yearly total | owner choice |
| 2026-12-25 | the `AppCta` webgl components (`GradientAscii`, `SpecularButton`) use lazy hydration (`hydrate-on-visible`, 300px margin) | their webgl setup ran at hydration although they sit at the page bottom; it hurt total blocking time |
| 2026-12-25 | Google Tag Manager loads on first user interaction instead of `onNuxtReady` | reduces total blocking time; trade-off: visitors who never interact are not tracked |
