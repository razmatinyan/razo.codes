# architecture

## rendering

The site is fully static. `pnpm generate` prerenders every route into `.output/public`, and nitro crawls links starting from `/`, so every work page linked from the index is prerendered automatically. There are no nuxt server routes and no runtime database.

The only runtime code is a small cloudflare worker (`worker/index.ts`) that serves `/api/github-contributions` and `/api/contact`. Every other request goes straight to the static assets. Nitro's cloudflare preset is not used, because it would force nuxt content onto a d1 database. `nitro.preset` is pinned to `static` in `nuxt.config.ts`, because nitro otherwise detects cloudflare's build environment and switches to `cloudflare-module` on its own.

Nuxt content v3 stores parsed content in sqlite at build time, using node's built-in `node:sqlite` through `content.experimental.sqliteConnector: 'native'`, so no `better-sqlite3` native build is needed. On the client, content queries made during client-side navigation are served from the prerendered payloads.

## modules

| module | purpose | notes |
| --- | --- | --- |
| `@nuxt/eslint` | linting and formatting | stylistic rules enabled; formats in place of prettier |
| `@nuxt/ui` | components, tailwind css v4, theming | also registers `@nuxt/icon` and `@nuxt/fonts` |
| `@nuxt/image` | optimized images | `ipx` provider; webp output by default (`image.ipx.modifiers.format`); images are prerendered on generate. Svgs and gifs skip ipx: `imageProvider(src)` (`app/utils/images.ts`) returns the built-in `none` provider for `.svg` and `.gif` sources, so they are served untouched (gifs keep their animation) |
| `@nuxtjs/seo` | seo suite: site config, robots, sitemap, schema.org, seo utils, link checker, ai ready | og image and skew protection disabled; see `seo.md` |
| `@nuxt/content` | markdown and data content | collections in `content.config.ts` |
| `lenis/nuxt` | smooth scroll | official module; provides `VueLenis` and `useLenis` |
| `@nuxtjs/turnstile` | spam protection for the contact form | installs `@nuxt/scripts`; the widget loads only when the form is visible; dev uses cloudflare's always-pass test key |
| `@nuxt/scripts` | Google Tag Manager and Turnstile | production builds load `GTM-TCK7S8JW` on the first user interaction (scroll, pointer, key or touch), which keeps it out of the initial load. Visitors who never interact are not tracked. Google Analytics 4 is configured in Tag Manager. |

`@nuxtjs/color-mode` is disabled (`ui.colorMode: false`) because the site is dark-only. See `theming.md`.

## app tree

```
UApp
  AppSmoothScroll          lenis root + gsap ticker sync
    NuxtLayout
      NuxtPage             gsap page transition from usePageTransition()
```

## error page

`app/error.vue` replaces `app.vue` when an error is shown, so it repeats `UApp > AppSmoothScroll > NuxtLayout` itself and keeps the header and footer. Its content is a card styled like `AppCta`: a bordered wide container over the violet `GradientAscii`, with the status code, a title, one line and a "Back to home" `SpecularButton`. A 404 says "Page not found", and any other error says "Something went wrong". The text reveals as lines and the button as an item on load (`PageSection` runs the reveals). The button keeps `href="/"` for no-js, and on click it calls `clearError({ redirect: '/' })`. Nav links clear the error on their own, because nuxt clears it after any client navigation.

On the static host, unknown urls get the generated `404.html` (see `deployment.md`), which boots the app and renders this page.

## directory conventions

- `app/components/`: `App*` prefix for global singletons (`AppSmoothScroll`, future `AppHeader`, `AppFooter`). Feature components are grouped in folders (e.g. `components/project/ProjectCard.vue` auto-imports as `ProjectCard`).
- `app/composables/`: `use*` functions, auto-imported.
- `app/plugins/`: `.client.ts` suffix for browser-only plugins.
- `app/utils/`: pure helpers, auto-imported.
- `content/`: content files, mirroring collection sources.
- `app/plugins/click-sound.client.ts`: plays `public/sounds/click.mp3` (Kenney click-003, cc0, via soundcn) on every click on a button or link, through the web audio api.
- `app/components/home/`: one component per home page section (`HomeIntro`, `HomeWork`, `HomeServices`, `HomeExperience`, `HomeVentures`, `HomeProjects`, `HomeStack`, `HomeGithub`, `HomeContact`), plus `HomeEntry`, the shared row (logo tile, name, subtitle, meta on the right, then details) used by experience, ventures and projects.
- `app/components/PageSection.vue`: shared section layout. Default: a centered 42rem column with the label on the left on desktop. `wide`: full `max-w-264` (66rem) width with the label above. An `id` makes the section a nav target.
- `app/components/AppHeader.vue`: fixed pill nav plus a separate "Book a free call" button of the same height, shown from `sm` up; below `sm` the header is the logo pill plus a burger pill opening a `UDropdownMenu` with the nav sections and the call to action. It opens `profile.booking` when set, otherwise it scrolls to contact. The nav items come from `headerNavigation` (`app/utils/navigation.ts`): items with an `id` scroll to a home section, and items with a `to` (Work, Blog) are page links that stay active on that page and every page below it. `useActiveSection` marks the last nav section whose top has passed 40% of the viewport, or the last one at the bottom of the page. A gsap-animated indicator glides to the hovered item, or to the active one when nothing is hovered.
- `app/components/AppScrollbar.vue`: the browser scrollbar is hidden on fine pointers (`main.css`) and replaced with a thumb-only scrollbar that follows lenis. Dragging it calls `lenis.scrollTo(position, { immediate: true })`, so it never lags behind smooth scrolling. It is hidden on touch devices, which keep their native overlay scrollbar.
- `app/components/contact/ContactForm.vue`: nuxt ui `UForm` with name, email and message, validated by `validateContactMessage` (errors appear only after the first submit, then update live as fields change; native browser validation is off with `novalidate`; required asterisks are dimmed grey). The turnstile widget renders only outside dev.. It posts to `/api/contact` with a hidden honeypot field (`website`) and a turnstile token, shows `LoadingSpinner` in the button while sending and reports the result with a toast.
- `shared/utils/`: code used by both the app and the worker (`github.ts`, `contact.ts`), auto-imported in the app.
- `worker/`: the cloudflare worker, split into `index.ts` (routing), `github.ts`, `contact.ts` and `env.ts` (bindings).
- `app/composables/useIdentitySchema.ts`, `useWorkSchema.ts` and `useBlogPostSchema.ts`: schema.org json-ld for the site identity, work pages and blog posts (see `seo.md`).
- `public/`: static files served from the root (`/favicon.ico`, `/logo.svg`, `/apple-touch-icon.png`, `/site.webmanifest`, `/og.jpg`, `/razmik-matinyan-cv.pdf`). Images live in `public/images/`.
