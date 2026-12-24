# agents guide

This is the primary guide for AI coding agents working in this repository. Read `RULES.md` first: its rules are mandatory.

## project

Personal portfolio website of razmik matinyan, served at https://razo.codes. It is fully static (SSG) and deployed to Cloudflare Workers static assets. All content and design will be provided by the owner over time. Do not invent content or design.

## stack

| concern | choice |
| --- | --- |
| framework | nuxt 4 (`app/` directory structure), vue 3, typescript |
| ui | nuxt ui v4 (tailwind css v4) |
| content | nuxt content v3 (native node sqlite connector) |
| images | nuxt image |
| fonts | nuxt fonts (registered by nuxt ui), inter; jetbrains mono for code only |
| icons | nuxt icon (registered by nuxt ui), phosphor (`i-ph-*`) for ui, simple-icons (`i-simple-icons-*`) for brand logos only |
| seo | `@nuxtjs/seo` (sitemap, robots, schema.org, seo utils, link checker, ai ready) |
| smooth scroll | lenis via the official `lenis/nuxt` module, with a custom scrollbar thumb |
| contact form | nuxt ui form, `@nuxtjs/turnstile`, resend through the worker |
| animation | gsap + scrolltrigger, driven by a custom plugin and composable |
| lint + format | nuxt eslint with stylistic rules (no prettier) |
| package manager | pnpm |
| hosting | cloudflare workers static assets (`wrangler.jsonc`) |

## commands

```bash
pnpm dev
pnpm lint:fix
pnpm lint
pnpm typecheck
pnpm generate
pnpm preview
pnpm deploy
```

Run `pnpm lint:fix` after writing code. Run `typecheck` and `generate` only after the owner approves (see `RULES.md` rule 4).

## structure

```
app/
  app.config.ts            nuxt ui colors and phosphor icon overrides
  app.vue                  root: UApp > AppSmoothScroll > NuxtLayout > NuxtPage
  error.vue                404 and error page inside the default layout
  assets/css/main.css      tailwind, nuxt ui, lenis css, theme tokens
  components/
    AppSmoothScroll.vue    lenis root instance synced to the gsap ticker
    AppHeader.vue          logo pill linking home, then the sticky pill nav (home sections plus work and blog page links)
    AppScrollbar.vue       custom scrollbar thumb synced with lenis
    LoadingSpinner.vue     svg spinner used in buttons
    contact/ContactForm.vue  contact form posting to /api/contact
    AppFooter.vue          line with contact buttons in the middle
    AppCta.vue             full-width call to action ending the home and work pages
    PageSection.vue        shared section layout and active-section tracking; runs reveals
    home/                  one component per home page section
    work/WorkCard.vue      selected work card
    work/WorkGallery.vue   full-window image slider (modal + carousel + thumbnails)
    blog/BlogCard.vue      blog index cover card
    content/WorkImages.vue `::work-images` wide image grid for work pages
    content/WorkImage.vue  `:work-image` inset image card, opens the gallery
    content/BlogImages.vue `::blog-images` wide image grid for blog posts
    content/BlogImage.vue  `:blog-image` bare rounded image, opens the gallery
    GradientAscii.vue      webgl ascii gradient background (vue bits)
    SpecularButton.vue     webgl glass button with a lit edge (vue bits)
  composables/
    useGsap.ts             gsap access, scoped context lifecycle, lazy plugins
    useReveal.ts           data-reveal scroll reveals (split lines, staggered items)
    useGithubContributions.ts  build-time github data, refreshed from the worker
    usePageTransition.ts   gsap-driven page transition hooks
    useIdentitySchema.ts   person json-ld from the profile
    useWorks.ts            works query shared by the home section and /work
    useWorkSchema.ts       work page json-ld and breadcrumbs
    useBlogPostSchema.ts   blog post json-ld and breadcrumbs
  layouts/default.vue
  pages/
    index.vue
    work/index.vue
    work/[slug].vue
    blog/index.vue
    blog/[slug].vue
  plugins/gsap.client.ts   registers scrolltrigger, provides $gsap
app/utils/workGallery.ts   collects work page images for the gallery
app/utils/workBody.ts      marks the first content paragraph of a work page for reveal
app/utils/blogPost.ts      reading time, post date format and draft check
app/utils/coverFlight.ts   flies the work card cover to the work page cover during the page transition
shared/utils/github.ts     github graphql fetch, shared by app and worker
shared/utils/contact.ts    contact message validation, shared by app and worker
worker/index.ts            cloudflare worker routing /api/* requests
worker/github.ts           /api/github-contributions
worker/contact.ts          /api/contact (turnstile check, resend email)
server/dev/contact.ts      dev-only /api/contact running worker/contact.ts without turnstile
content/                   markdown and data files for nuxt content
content.config.ts          collection definitions and schemas
public/                    static assets (favicons, logo, og image, work images)
public/.assetsignore       keeps work png masters out of the cloudflare upload
docs/                      project documentation for humans and agents
docs/llms/                 local, gitignored llms.txt references for nuxt and nuxt ui
```

## documentation

- `docs/architecture.md`: rendering mode, modules, directory conventions
- `docs/animations.md`: gsap, lenis and page transitions, with usage patterns
- `docs/content.md`: nuxt content collections and how to add content
- `docs/theming.md`: colors, dark-only mode, font, icons
- `docs/seo.md`: seo modules, titles, social images and structured data
- `docs/deployment.md`: static generation and cloudflare deployment
- `docs/decisions.md`: log of every agreed decision

## framework references

Before writing nuxt or nuxt ui code, consult the local references, which may be newer than your training data:

- `docs/llms/llms.txt` and `docs/llms/llms-full.txt`: nuxt docs
- `docs/llms/llms-nuxt-ui.txt` and `docs/llms/llms-nuxt-ui-full.txt`: nuxt ui docs

These files are large. Search them with grep for the topic you need instead of reading them whole. They are gitignored; if they are missing, ask the owner or fetch them from https://nuxt.com/llms.txt and https://ui.nuxt.com/llms.txt.

## coding conventions

- Use `<script setup lang="ts">` and the composition api only.
- Rely on nuxt auto-imports. Import explicitly only from external packages (`gsap`, `lenis`).
- Prefer nuxt ui components and nuxt modules over custom implementations or third-party libraries. If nuxt has a module for something, use the module.
- Use phosphor icons (`i-ph-`) for all ui icons. Use simple-icons (`i-simple-icons-`) only for brand and technology logos. Both are bundled locally through `@iconify-json/ph` and `@iconify-json/simple-icons`.
- Use only the inter font for text. JetBrains Mono (`font-mono`) is for code only.
- The site is dark-only. Never add light-mode styles, color mode switches or `dark:` variants.
- Use `NuxtImg` / `NuxtPicture` for images, never raw `<img>`. Raster images are served as webp (set globally in `nuxt.config.ts`). Svgs and gifs are never converted: pass `:provider="imageProvider(src)"` so they use the `none` provider.
- Fetch content with `queryCollection` inside `useAsyncData`.
- Animations must use `useGsap(setup, scope)` so they are scoped and reverted on unmount.
- No comments in code. No all-caps rendered text; use sentence case.

## formatting

ESLint is the only formatter, using `@nuxt/eslint` stylistic rules plus `eslint-plugin-format` for css. The style is tabs (width 4), single quotes, no semicolons and arrow parens only when needed.

The owner's editor is zed. `.zed/settings.json` makes ctrl+s run `source.fixAll.eslint` for javascript, typescript, vue and css, disables zed's built-in prettier, and turns off format-on-save for json, yaml and markdown. The output is identical to `pnpm lint:fix`. `.editorconfig` holds the same indentation rules for any other editor.
