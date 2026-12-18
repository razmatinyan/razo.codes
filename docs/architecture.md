# architecture

## rendering

The site is fully static. `pnpm generate` prerenders every route into `.output/public`, and nitro crawls links starting from `/`, so every project page linked from the index is prerendered automatically. There are no server routes and no runtime database.

Nuxt content v3 stores parsed content in sqlite at build time, using node's built-in `node:sqlite` through `content.experimental.sqliteConnector: 'native'`, so no `better-sqlite3` native build is needed. On the client, content queries made during client-side navigation are served from the prerendered payloads.

## modules

| module | purpose | notes |
| --- | --- | --- |
| `@nuxt/eslint` | linting and formatting | stylistic rules enabled; formats in place of prettier |
| `@nuxt/ui` | components, tailwind css v4, theming | also registers `@nuxt/icon` and `@nuxt/fonts` |
| `@nuxt/image` | optimized images | `ipx` provider; images are prerendered on generate |
| `@nuxt/content` | markdown and data content | collections in `content.config.ts` |
| `lenis/nuxt` | smooth scroll | official module; provides `VueLenis` and `useLenis` |

`@nuxtjs/color-mode` is disabled (`ui.colorMode: false`) because the site is dark-only. See `theming.md`.

## app tree

```
UApp
  AppSmoothScroll          lenis root + gsap ticker sync
    NuxtLayout
      NuxtPage             gsap page transition from usePageTransition()
```

## directory conventions

- `app/components/`: `App*` prefix for global singletons (`AppSmoothScroll`, future `AppHeader`, `AppFooter`). Feature components are grouped in folders (e.g. `components/project/ProjectCard.vue` auto-imports as `ProjectCard`).
- `app/composables/`: `use*` functions, auto-imported.
- `app/plugins/`: `.client.ts` suffix for browser-only plugins.
- `app/utils/`: pure helpers, auto-imported.
- `content/`: content files, mirroring collection sources.
- `public/`: static files served from the root (`/favicon.ico`, `/og.png`).
