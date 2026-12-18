# claude code

@RULES.md
@AGENTS.md

## workflow

1. Before starting a task, read the relevant file in `docs/` and grep `docs/llms/` for any nuxt or nuxt ui api you are not certain about.
2. If any decision is open (library, structure, naming, design, behavior), ask the owner with concrete options and a recommendation. Do not assume.
3. Implement the agreed change.
4. Run `pnpm lint:fix` to format and fix lint issues.
5. For new features, ask the owner before running `pnpm typecheck` and `pnpm generate`.
6. Update `docs/` when behavior, structure or conventions change, and add agreed decisions to `docs/decisions.md`.
7. Commit only when asked, using the format in `RULES.md`.

## skills

Use these skills when relevant: `nuxt`, `nuxt4-patterns`, `vue-best-practices`, `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-frameworks`, `gsap-performance`, `gsap-plugins`, `tailwind-design-system`.

## nuxt ui mcp

For component apis, props, slots and examples, the nuxt ui mcp server at `https://ui.nuxt.com/mcp` can be used when it is connected. Otherwise, grep `docs/llms/llms-nuxt-ui-full.txt`.
