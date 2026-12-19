# deployment

The site deploys to cloudflare workers as static assets plus one small worker script (`worker/index.ts`) for `/api/*`.

## build

```bash
pnpm generate
```

The output goes to `.output/public`, which contains prerendered html for every route, `200.html`, `404.html`, payloads and optimized images.

## cloudflare

`wrangler.jsonc` serves `.output/public` as static assets, with `not_found_handling: "404-page"` so unknown routes get the generated `404.html`. `main` points to `worker/index.ts`, and `run_worker_first: ["/api/*"]` sends only api requests to it. Wrangler bundles the worker on deploy.

```bash
pnpm deploy
```

This runs `nuxt generate` followed by `wrangler deploy`. If the cloudflare git integration is connected, configure it with:

- build command: `pnpm generate`
- deploy command: `pnpm wrangler deploy`
- node version: 22.5 or newer (needed for `node:sqlite`)

## github contributions

The github section (`HomeGithub.vue`) shows contributions from April 1 (of the current year, or the previous one before April) to today, from the full-year data the api returns. Squares have fixed sizes per breakpoint (6px, 8px from 480px, 14px from `lg`) so every square is identical and the grid always fits; the radius scales with them (3px on desktop). A custom dark tooltip shows the date and count on hover and is clamped inside the section. The total since April is centered below.

1. At build time, `useGithubContributions()` calls the github graphql api with `NUXT_GITHUB_TOKEN` (from `.env` locally, or a build variable in cloudflare git builds), and the result is prerendered into the page.
2. In the browser, the same composable requests `/api/github-contributions`, which the worker answers using the `GITHUB_TOKEN` secret, cached at the edge for one hour. The fresh data replaces the prerendered data, so no rebuild is ever needed.

If the token is missing at build time, the section is hidden in the html and appears once the worker responds. In `pnpm dev` there is no worker, so only the build-time data is used.

Secrets:

| name | where | purpose |
| --- | --- | --- |
| `NUXT_GITHUB_TOKEN` | `.env` (see `.env.example`) or cloudflare build variables | build-time fetch |
| `GITHUB_TOKEN` | worker secret: `pnpm wrangler secret put GITHUB_TOKEN` | runtime fetch |

Both can hold the same github token. It needs no scopes; it only reads public profile data.

## notes

- Nuxt image uses the `ipx` provider, and images referenced in prerendered pages are optimized at build time. Dynamic image urls that are not present during prerendering will not be optimized.
- The old static `index.html` site was removed. The `public/` assets (favicons, logo, og image) were kept.
