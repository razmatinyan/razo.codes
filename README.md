# razo.codes

Personal portfolio of razmik matinyan.

## stack

nuxt 4, nuxt ui, nuxt content, nuxt image, nuxt fonts (inter), phosphor icons, gsap, lenis. Statically generated and hosted on cloudflare workers.

## setup

Requires node 22.5+ (node 26 recommended, for the native sqlite used by nuxt content) and pnpm.

```bash
pnpm install
pnpm dev
```

## scripts

| script | description |
| --- | --- |
| `pnpm dev` | start the dev server at http://localhost:3000 |
| `pnpm generate` | prerender the static site to `.output/public` |
| `pnpm preview` | preview the generated site |
| `pnpm lint` | run eslint |
| `pnpm lint:fix` | fix and format with eslint |
| `pnpm typecheck` | run vue-tsc type checking |
| `pnpm deploy` | generate and deploy to cloudflare workers |

## ai-assisted development

- `RULES.md`: mandatory project rules
- `AGENTS.md`: guide for ai coding agents
- `CLAUDE.md`: claude code entry point (imports the two files above)
- `docs/`: architecture, animations, content, theming, deployment and the decision log
- `docs/llms/`: local nuxt and nuxt ui llms.txt references (gitignored)
