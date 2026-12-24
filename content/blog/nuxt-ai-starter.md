---
title: One command to a Nuxt 4 project that is ready for AI agents
description: Nuxt AI starter sets up a Nuxt 4 project in one command, with modules, AGENTS.md, skills and MCP config for Claude Code, Codex, Cursor and Copilot.
date: 2026-12-24
cover: /images/blog/nuxt-ai-starter/cover.png
coverLink: https://github.com/razmatinyan/nuxt-ai-starter
ogImage: /images/blog/nuxt-ai-starter/og.png
tags:
  - Nuxt
  - AI agents
  - Claude Code
  - Open source
links:
  - label: GitHub
    to: https://github.com/razmatinyan/nuxt-ai-starter
---

Every time I started a new Nuxt project I did the same things in the same order. Pick the modules, install them, write rules for the AI agent, and a week later notice something I had missed. None of it is hard, so I turned the whole routine into one command: Nuxt AI starter.

## The routine I kept repeating

A new Nuxt project always started the same way:

1. Remember which modules I want (UI, images, fonts, SEO, security, testing) and install and configure each one.
2. Write rules for the AI agent: how code should look, what it may do without asking, which commands to run.
3. Start building.
4. Notice halfway through that I had missed something, stop, and fix it.

Two things went wrong more than once. I forgot to switch off the Claude co-author line, so it kept appearing on my commits. And when I wrote the agent rules from memory, I left out important ones, then got results I did not expect.

None of these steps is difficult. They are routine, and routine gets done from memory, which is exactly where things get missed. It gets worse with several AI tools, because each one wants its own files and folders for rules, skills and settings.

## What the starter does

One command starts a setup wizard:

```bash [terminal]
npm create nuxt-ai-starter@latest my-app
```

::blog-images
:blog-image{src="/images/blog/nuxt-ai-starter/demo.gif" alt="The setup wizard: pick a starting point, features and AI tools, then the project is installed" wide}
::

It asks three groups of questions. Arrow keys move, space toggles, enter confirms.

1. **Project:** package manager, a starting point (SaaS app, content site, minimal or custom), UI library, authentication and database.
2. **Features:** one grouped list that is pre-selected from the starting point: testing, Zod, Image, Fonts, SEO, security, accessibility checks, i18n, the AI SDK, GSAP and Lenis, Redis and Docker.
3. **AI agents:** which tools the team uses (Claude Code, Codex, Cursor, GitHub Copilot), what agents may do without asking, and the comment style.

The pre-selection is the part that fixes the forgetting. I no longer have to remember what a content site needs. I only deselect what I don't want.

The agent step works the same way. The defaults cover the rules I used to forget: no co-author line on commits (you can turn it on), no typecheck or build after small edits without asking, stay in scope, ask before adding dependencies, and never read `.env`.

Then it writes the project, and only the project. The wizard itself is not left behind in it. You get:

- One `AGENTS.md` for every agent, generated from your answers. `CLAUDE.md` imports it.
- Skills for features, data fetching, server routes, components, testing and upgrades, copied for Claude Code and Codex.
- The Nuxt MCP server configured for each tool.
- One formatter, ESLint stylistic, that runs on save, after every edit an agent makes, before each commit and in CI.
- A CI workflow for lint, typecheck, tests and build.

```txt [my-app]
AGENTS.md, CLAUDE.md        agent instructions (generated)
ai.config.json              your setup answers (used by ai:config / ai:update)
.claude/ .agents/ .codex/   per-tool config, skills, subagents, format hook
app/ server/ shared/        the Nuxt app
docs/                       architecture, decisions, AI workflow, evals
```

## Changing your mind later

The other half of my routine was noticing something halfway through, so the starter handles that too. Inside the project, `npm run ai:update` adds modules and features, and `npm run ai:config` changes the agent rules and regenerates the files. Neither touches your app code.

```bash [terminal]
npm run ai:update
npm run ai:config
```

For a Nuxt project that already exists, the skills are also available as a Claude Code plugin: `/plugin marketplace add razmatinyan/nuxt-ai-starter`.

## What it does not do

- It is Nuxt 4 only.
- The module list and the defaults are my choices. The formatter, for example, is ESLint stylistic with tabs and single quotes. The files are yours after generation, so change them freely.
- It is new. The command is at version 0.3, and I would rather hear what is missing than guess.

## Try it

```bash [terminal]
npm create nuxt-ai-starter@latest my-app
# or
pnpm create nuxt-ai-starter my-app
```

To skip the questions, pass a preset and a package manager:

```bash [terminal]
npm create nuxt-ai-starter@latest my-app -- --preset saas --pm pnpm --yes
```

- Code and docs: [github.com/razmatinyan/nuxt-ai-starter](https://github.com/razmatinyan/nuxt-ai-starter) (MIT licensed)
- Package: [create-nuxt-ai-starter on npm](https://www.npmjs.com/package/create-nuxt-ai-starter)

If you try it, I would like to know what the wizard should ask that it doesn't yet, and which agents or editors you want supported. Tell me in [Discussions](https://github.com/razmatinyan/nuxt-ai-starter/discussions/1) or open an issue.
