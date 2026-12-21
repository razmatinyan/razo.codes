---
title: Nuxt email module
description: Provider-agnostic transactional email for Nuxt 4, with Vue templates and type-safe composables.
order: 4
category: Nuxt module
year: 2026
cover: /images/work/nuxt-email/cover.png
ogImage: /images/work/nuxt-email/og.png
stack:
  - Nuxt
  - Vue
  - TypeScript
links:
  - label: GitHub
    to: https://github.com/razmatinyan/nuxt-email
  - label: Nuxt modules
    to: https://nuxt.com/modules/nuxt-email
  - label: npm
    to: https://www.npmjs.com/package/@razmatinyan/nuxt-email
  - label: Demo
    to: https://github.com/razmatinyan/nuxt-email-demo
---

Nuxt email is an open-source Nuxt 4 module for transactional email: the welcome, password reset and order confirmation emails every app sends. You write templates as Vue components, send them from server routes with one auto-imported composable, and switch between Resend, SendGrid, Postmark and SMTP by changing one line of config. It is published on npm as `@razmatinyan/nuxt-email` under the MIT license.

```bash [terminal]
npm install @razmatinyan/nuxt-email
```

## Problem

Sending email from a Nuxt app usually means the same setup every time. You add a provider SDK, write HTML in template strings, inline the CSS by hand so email clients render it, add retries and keep the API key away from the client. Switching providers means rewriting the send code, and during development real emails either go out or nothing can be tested.

I wanted email to feel like the rest of Nuxt: a config key, a folder of Vue files and an auto-imported composable.

## Decisions

### One config, any provider

Every provider sits behind the same API, so switching is a config change, not a code change. A `console` provider logs emails to the terminal, which makes it the default for local development.

::code-group
```ts [nuxt.config.ts (Console)]
export default defineNuxtConfig({
  modules: ['@razmatinyan/nuxt-email'],
  email: {
    provider: 'console',
    from: 'App <noreply@myapp.com>',
  },
})
```

```ts [nuxt.config.ts (Resend)]
export default defineNuxtConfig({
  modules: ['@razmatinyan/nuxt-email'],
  email: {
    provider: 'resend',
    from: 'Acme <hello@acme.com>',
    apiKey: process.env.NUXT_EMAIL_API_KEY,
  },
})
```

```ts [nuxt.config.ts (SMTP)]
export default defineNuxtConfig({
  modules: ['@razmatinyan/nuxt-email'],
  email: {
    provider: 'smtp',
    from: 'Acme <hello@acme.com>',
    smtp: {
      host: 'smtp.example.com',
      port: 587,
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  },
})
```
::

The REST providers (Resend, SendGrid and Postmark) call their APIs with Nitro's built-in `$fetch`, so the module adds no provider SDKs to your dependencies. SMTP runs on `nodemailer`, an optional peer dependency you only install if you use it.

An app can also configure several providers at once. Each entry in `providers` holds its own credentials and sender, and any single send can pick one:

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  email: {
    provider: 'resend',
    from: 'Acme <hello@acme.com>',
    providers: {
      resend: { apiKey: process.env.RESEND_API_KEY },
      postmark: {
        apiKey: process.env.POSTMARK_API_KEY,
        from: 'Acme <tx@acme.com>',
      },
    },
  },
})
```

```ts
await sendEmail(
  { to, subject, template, props },
  { provider: 'postmark' },
)
```

### Server only

`useEmail()` is registered as a server auto-import only, so it can't end up in the client bundle. Credentials live in private runtime config and never reach the browser.

```ts [server/api/register.post.ts]
export default defineEventHandler(async () => {
  const { sendEmail } = useEmail()

  return await sendEmail({
    to: 'user@example.com',
    subject: 'Welcome!',
    html: '<h1>Welcome!</h1><p>Thanks for signing up.</p>',
  })
})
```

### Templates are Vue components

An email template is a `.vue` file in `server/emails/` with typed props. Templates in subfolders are named by their path, like `auth/reset`.

```vue [server/emails/welcome.vue]
<script setup lang="ts">
defineProps<{ name: string, verifyUrl: string }>()
</script>

<template>
  <div style="font-family: sans-serif; padding: 24px;">
    <h1>Welcome, {{ name }}!</h1>
    <p>Please confirm your email address.</p>
    <a :href="verifyUrl">Verify</a>
  </div>
</template>
```

```ts
await sendEmail({
  to: user.email,
  subject: 'Welcome to Acme!',
  template: 'welcome',
  props: { name: user.name, verifyUrl },
})
```

At build time the module scans the folder and writes one file that imports every template, and Nitro compiles them with `unplugin-vue` into the server bundle. On send, the component is rendered with Vue's server renderer, `juice` inlines the CSS for email clients, and a plain-text version is generated from the HTML.

### A result, never a throw

A provider never throws. Every send returns the same structured result, whichever provider handled it:

```ts
interface EmailResponse {
  success: boolean
  messageId?: string
  error?: string
  provider: string
  duration: number
}
```

Failures that look temporary, like rate limits, server errors, timeouts and connection resets, are retried with a growing delay (two retries by default). Client errors are not retried, since sending the same request again won't fix it.

Mistakes are caught before a provider is ever called. Every send needs a recipient, a subject and some content, addresses are validated, the `Name <email>` form is accepted, and newlines are rejected to prevent header injection.

### Sending in batches

`sendBatch` sends a list of emails in chunks with a concurrency limit (five by default). A failed email becomes a failed result instead of rejecting the whole batch, so one bad address doesn't stop the rest.

```ts
const { sendBatch } = useEmail()

const results = await sendBatch(
  users.map(user => ({
    to: user.email,
    subject: 'Newsletter',
    template: 'newsletter',
    props: { name: user.name },
  })),
  { concurrency: 10 },
)

const failed = results.filter(result => !result.success)
```

Every send also supports attachments, CC and BCC, reply-to and custom headers. Tags and scheduled sends are applied by the providers that support them and ignored by the rest.

### Built for development

In development, an Email tab appears in Nuxt DevTools. It lists the templates, previews them live, sends a test through any configured provider and shows a log of the session's sends. A template can export sample props for the preview:

```vue [server/emails/welcome.vue]
<script lang="ts">
export const previewProps = {
  name: 'Jane Doe',
  verifyUrl: 'https://example.com/verify',
}
</script>
```

The tab is backed by dev-only routes, which also work on their own:

| Route | Purpose |
| --- | --- |
| `GET /_email/preview/:template` | Render a template to HTML |
| `GET /_email/templates` | List templates and their preview props |
| `POST /_email/send-test/:template` | Send a test email |
| `GET /_email/log` | Recent sends from this dev session |
| `GET /_email/config` | Configured provider and available list |

None of it reaches production. The routes and the tab are only registered in dev mode, and the send log is tree-shaken out of production builds. Sends are skipped during prerendering, so `nuxi generate` never sends real email. A common setup logs to the terminal locally and sends for real in production:

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  email: {
    provider: process.env.NODE_ENV === 'production'
      ? 'resend'
      : 'console',
    from: 'App <noreply@app.com>',
    apiKey: process.env.NUXT_EMAIL_API_KEY,
  },
})
```

### Tested on every push

Every provider and utility has unit tests, and an integration test boots Nuxt with a fixture app. On every push and pull request, CI runs lint, a type check and the unit tests on Node 20 and 22.
