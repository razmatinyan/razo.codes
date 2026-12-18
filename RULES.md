# rules

These rules are mandatory for every contributor, human or AI. If a rule conflicts with anything else in this repo, the rule wins.

## 1. commits

- Use conventional commits: `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, `style:`, `perf:`, `build:`, `ci:`.
- Messages must be very short, lowercase, imperative and descriptive.
  - good: `feat: add project page transition`
  - good: `chore: update nuxt ui`
  - bad: `Updated some stuff in the header component and fixed things`
- One logical change per commit.
- Never commit or push unless the owner explicitly asks.

## 2. no all-caps text on the website

- Never render text in all caps, like `UPPERCASE TEXT`.
- Use normal sentence case: text starts with an uppercase letter (`Selected projects`, `Get in touch`, `Back`). Proper nouns keep their usual casing (`Nuxt`, `GitHub`).
- This covers headings, buttons, labels, navigation, meta titles, descriptions, alt text, error messages and content files.
- Do not use the `uppercase` utility or `text-transform: uppercase`.
- If a Nuxt UI component applies `uppercase` by default (e.g. `UKbd`), override it with `normal-case` through the `ui` prop or `app.config.ts`.
- Common acronyms (`AI`, `UI`, `API`) are not all-caps text and are allowed.
- Code identifiers (variables, components, types) follow normal code conventions. The rule applies to rendered text only.

## 3. no comments in code

- Do not write comments in any source file: `.vue`, `.ts`, `.js`, `.mjs`, `.css`, config files.
- Make code self-explanatory with clear naming and small functions instead.
- Markdown docs (`docs/`, root `*.md`) are documentation, not code, and are exempt.

## 4. verification policy

- Do not run `typecheck`, `build`/`generate` or the full check suite after small refactors.
- Run them only after building a new feature, and only after the owner approves.
- `pnpm lint:fix` is the formatter. Run it after writing or editing code; it is not a check and does not need approval.
- There are no tests in this project and none will be added.

## 5. discuss every decision

- Clarify and discuss every decision with the owner before implementing it: libraries, architecture, naming, file structure, design, content, animation behavior.
- Present options with a recommendation, then wait for the answer.
- Do not design anything (layout, styling, motion) without explicit direction.
- Record agreed decisions in `docs/decisions.md`.
