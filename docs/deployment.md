# deployment

The site deploys to cloudflare workers as static assets only, with no worker script.

## build

```bash
pnpm generate
```

The output goes to `.output/public`, which contains prerendered html for every route, `200.html`, `404.html`, payloads and optimized images.

## cloudflare

`wrangler.jsonc` serves `.output/public` as static assets, with `not_found_handling: "404-page"` so unknown routes get the generated `404.html`.

```bash
pnpm deploy
```

This runs `nuxt generate` followed by `wrangler deploy`. If the cloudflare git integration is connected, configure it with:

- build command: `pnpm generate`
- deploy command: `pnpm wrangler deploy`
- node version: 22.5 or newer (needed for `node:sqlite`)

## notes

- Nuxt image uses the `ipx` provider, and images referenced in prerendered pages are optimized at build time. Dynamic image urls that are not present during prerendering will not be optimized.
- The old static `index.html` site was removed. The `public/` assets (favicons, logo, og image) were kept.
