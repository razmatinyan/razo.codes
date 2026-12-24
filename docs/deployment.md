# deployment

The site deploys to cloudflare workers as static assets plus one small worker script (`worker/index.ts`) for `/api/*`.

## build

```bash
pnpm generate
```

The output goes to `.output/public`, which contains prerendered html for every route, `200.html`, `404.html`, payloads and optimized images.

## cloudflare

`wrangler.jsonc` serves `.output/public` as static assets, with `not_found_handling: "404-page"` so unknown routes get the generated `404.html`. `main` points to `worker/index.ts`, and `run_worker_first: ["/api/*"]` sends only api requests to it. Wrangler bundles the worker on deploy.

`public/.assetsignore` is copied into `.output/public`, and wrangler skips the files it matches when uploading assets. It excludes the work screenshot masters (`images/work/*/*.png`) except `og.png` and `cover.png`. The masters are only needed at build time, where nuxt image turns them into the prerendered webp files under `/_ipx/`. Nuxt image's `dir` option would not help here: it adds that folder to the public assets, so the masters would still be copied into the output.

```bash
pnpm deploy
```

This runs `nuxt generate` followed by `wrangler deploy`. If the cloudflare git integration is connected, configure it with:

- build command: `pnpm generate`
- deploy command: `pnpm wrangler deploy`
- node version: 22.5 or newer (needed for `node:sqlite`)

The build command is required: without it `.output/public` does not exist when wrangler deploys. In cloudflare's build environment nitro would auto-select the `cloudflare-module` preset, which writes its own `.output/server/wrangler.json` and redirects wrangler to it, so `worker/index.ts` is not found. `nitro.preset: 'static'` in `nuxt.config.ts` prevents this.

## github contributions

The github section (`HomeGithub.vue`) shows contributions from the Sunday on or before the most recent April 1 through today. The first column includes the available March contributions for that week. Squares have fixed sizes per breakpoint (6px, 8px from 480px, 14px from `lg`) so every square is identical and the grid always fits; the radius scales with them (3px on desktop). A custom dark tooltip shows the date and count on hover and is clamped inside the section. Below it, centered, is the total for the last year from the api (`contributions in the last year`), not just the visible range.

1. At build time, `useGithubContributions()` calls the github graphql api with `NUXT_GITHUB_TOKEN` (from `.env` locally, or a build variable in cloudflare git builds), and the result is prerendered into the page.
2. In the browser, the same composable requests `/api/github-contributions`, which the worker answers using the `GITHUB_TOKEN` secret, cached at the edge for one hour. The fresh data replaces the prerendered data, so no rebuild is ever needed.

If the token is missing at build time, the section is hidden in the html and appears once the worker responds. In `pnpm dev` there is no worker, so only the build-time data is used.

Secrets:

| name | where | purpose |
| --- | --- | --- |
| `NUXT_GITHUB_TOKEN` | `.env` (see `.env.example`) or cloudflare build variables | build-time fetch |
| `GITHUB_TOKEN` | worker secret: `pnpm wrangler secret put GITHUB_TOKEN` | runtime fetch |

Both can hold the same github token. It needs no scopes; it only reads public profile data.

## contact form

`ContactForm.vue` posts `{ name, email, message, website, token }` to `/api/contact`. The worker (`worker/contact.ts`):

1. rejects bodies over 20 kb and anything that is not a post;
2. silently accepts and drops the message when the honeypot field `website` is filled;
3. validates the fields with the same `validateContactMessage` the form uses;
4. verifies the turnstile token with cloudflare's siteverify api;
5. sends the email through resend from `contactSender` (`noreply@razo.codes`) to `contactRecipient` (`contact@razo.codes`) with a bcc to `contactCopyRecipient` (`razmatinyan28@gmail.com`), all in `shared/utils/contact.ts`, with the visitor's email as reply-to.

In `pnpm dev` the worker does not run, so `nuxt.config.ts` registers a dev-only nitro handler (`$development.serverHandlers`) for `POST /api/contact`. `server/dev/contact.ts` calls the same `handleContact` with `RESEND_API_KEY` from `.env` and `verifyHuman: false`, so the form sends real emails from dev without turnstile. The form also skips the turnstile widget in dev (`import.meta.dev`). The handler is not part of the static build. To test the production flow with turnstile, run `pnpm generate && pnpm wrangler dev`.

| name | where | purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | worker secret: `pnpm wrangler secret put RESEND_API_KEY` | sends the email |
| `TURNSTILE_SECRET_KEY` | worker secret: `pnpm wrangler secret put TURNSTILE_SECRET_KEY` | verifies the turnstile token |
| `NUXT_PUBLIC_TURNSTILE_SITE_KEY` | cloudflare build variables only | turnstile widget site key, baked in at build |

Keep `NUXT_PUBLIC_TURNSTILE_SITE_KEY` out of `.env`, not even as an empty line: an empty value overrides the test site key that `@nuxtjs/turnstile` uses in dev, and the widget never returns a token. Locally, `TURNSTILE_SECRET_KEY` in `.env` holds cloudflare's always-pass test secret (`1x0000000000000000000000000000000AA`) for `wrangler dev` (build with `NUXT_PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA pnpm generate` to match); production uses the real secret set with `wrangler secret put`.

### receiving mail at contact@razo.codes

`contact@razo.codes` is received by resend (resend receiving), not cloudflare. The root mx record of razo.codes points to resend's receiving server and must be the lowest priority mx; the receiving mx record must be verified in the resend dashboard, otherwise resend drops incoming mail. Messages appear in the resend dashboard inbox. Resend does not forward received mail; only contact form messages reach gmail, through the bcc. Emails sent directly to `contact@razo.codes` stay in resend.

## notes

- Nuxt image uses the `ipx` provider, and images referenced in prerendered pages are optimized at build time. Dynamic image urls that are not present during prerendering will not be optimized.
- The old static `index.html` site was removed. The `public/` assets (favicons, logo, og image) were kept.
