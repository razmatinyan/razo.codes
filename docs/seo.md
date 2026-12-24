# seo

SEO runs on the `@nuxtjs/seo` suite (v6). Everything is generated at build time with the rest of the static site.

## site config

`site` in `nuxt.config.ts` is the single source for the site url, name and title separator:

| key | value |
| --- | --- |
| `url` | `https://razo.codes` (used for canonical urls, absolute og images, sitemap and schema ids) |
| `name` | `Razmik Matinyan` (`og:site_name`, `%siteName` in titles) |
| `separator` | `·` |
| `defaultLocale` | `en` |

Indexing is on only for production builds (`site.indexable` follows `NUXT_SITE_ENV`). Set `NUXT_SITE_ENV=staging` on preview builds to block indexing.

## bundled modules

| module | status | what it does here |
| --- | --- | --- |
| site config | on | shared config above |
| seo utils | on | title template, canonical, `og:url`, `og:type`, `og:site_name`, absolute `og:image` urls, `og:title`/`og:description` inferred from title and description |
| robots | on | `/robots.txt` (with the sitemap), `noindex` on the prerendered `404.html` |
| sitemap | on | `/sitemap.xml` with every prerendered route; the `works` and `blog` collections are registered with `defineSitemapSchema`; blog drafts are filtered out |
| schema.org | on | json-ld graph (see below) |
| link checker | on | checks links during `pnpm generate` and reports broken ones (warnings, does not fail the build) |
| ai ready | on | `/llms.txt` and markdown versions of pages for ai search engines |
| og image | off (`ogImage: false`) | og images are static files provided by the owner |
| skew protection | off (`skewProtection: false`) | not needed on a static site |

## titles and descriptions

- Template: `%s · Razmik Matinyan`. Work pages set only their title (`Sygen · Razmik Matinyan`).
- The home page flips the template (`%siteName %separator %s`) and uses `profile.role`: `Razmik Matinyan · Senior software engineer`.
- Home description: `profile.seo.description` in `content/profile.yml`, written for search snippets (about 155 to 160 characters, third person). Work descriptions come from each work's `description`.
- Keep titles under about 60 characters.

## social images

- Default: `public/og.jpg` (1200x630), set in `app.vue` with `twitter:card` `summary_large_image`. Its alt text is `profile.seo.imageAlt`; update it whenever the image text changes.
- A work can set `ogImage` in its frontmatter (a path in `public/`, also 1200x630). Without it, the work page uses the default image.
- Relative image paths are made absolute by seo utils.

## icons

All icons come from `public/logo.svg` (the violet logo on a transparent background).

| file | size | look |
| --- | --- | --- |
| `logo.svg` | vector | used as the svg favicon |
| `favicon.ico` | 16, 32 and 48 px in one file | logo on transparent, full width |
| `apple-touch-icon.png` | 180x180 | logo at 60% width, centered on `#09090b` |
| `icon-192.png`, `icon-512.png` | 192 and 512 | same as the apple icon; 512 is also the maskable icon (the logo stays inside the safe zone) |
| `site.webmanifest` | | name, `#09090b` theme and background, the two icons, `display: browser` |

The head links live in `app.head.link` in `nuxt.config.ts` and carry a `?v=2` query. Bump it whenever the logo changes so crawlers and browsers treat the icons as new files. When the logo changes, regenerate every raster icon from the new svg with sharp, using the same sizes and layout.

## structured data

| node | where | source |
| --- | --- | --- |
| `Person` (site identity, `/#identity`) | every page, `useIdentitySchema` in `app.vue` | `profile`: name, role, seo description, photo, email, phone, location as `PostalAddress`, `https://` contacts as `sameAs`; `stack` item names as `knowsAbout` |
| `WebSite` | every page | added by the module, published by the person |
| `WebPage` + `ProfilePage` | home | `pages/index.vue`, `mainEntity` (required by Google for profile pages) and `about` point to the person |
| `WebPage` + `CollectionPage`, `BreadcrumbList` | work index | `pages/work/index.vue`: Home > Work |
| `WebPage` + `CollectionPage`, `BreadcrumbList` | blog index | `pages/blog/index.vue`: Home > Blog |
| `WebPage`, `BreadcrumbList`, `BlogPosting` | blog posts | `useBlogPostSchema` in `pages/blog/[slug].vue`: Home > Blog > title; the post has headline, description, `datePublished`, tags as keywords, image and the person as author. The page also sets `article:published_time` and `article:tag` meta |
| `WebPage`, `BreadcrumbList`, `CreativeWork` | work pages | `useWorkSchema` in `pages/work/[slug].vue`: Home > Work (`/work`) > title; the work has name, description, category, year, stack as keywords, image, external links as `sameAs`, and the person as author |

## checking

After `pnpm generate`, check `.output/public/robots.txt`, `sitemap.xml`, `llms.txt` and the `<head>` of `index.html` and a work page. Validate the json-ld with the rich results test (https://search.google.com/test/rich-results) and social previews with https://www.opengraph.xyz.
