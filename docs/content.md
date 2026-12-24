# content

Content is managed with nuxt content v3. Collections are defined in `content.config.ts`.

## collections

### works

Works are pieces of work shown in the selected work section, each with its own page. They are not the same as personal projects (ventures like Forrrow or Sygen), which get their own section.

- type: `page` (each file becomes a route)
- source: `content/works/*.md` with prefix `/work`
- routes: `/work` lists every work by `order` (`app/pages/work/index.vue`), `/work/<file-name>` renders a work (`app/pages/work/[slug].vue`)

`/work` and the home Selected work section share the `useWorks` query (same `works` key), so both show the same `WorkCard` grid: cover with the hover slideshow, title, category and description. The page has a "Work" title above the grid and ends with `AppCta`. The home section lists every work too.

| field | type | required | description |
| --- | --- | --- | --- |
| `title` | string | yes | project title (sentence case) |
| `description` | string | yes | short summary, used for seo |
| `order` | number | no | sort order in selected work (ascending) |
| `cover` | string | no | `/images/work/<slug>/cover.png`, a designed 3:2 image |
| `ogImage` | string | no | `/images/work/<slug>/og.png`, 1200x630; falls back to `/og.jpg` |
| `sitemap` | object | no | sitemap overrides (`lastmod`, `changefreq`, `priority`, `images`); set `sitemap: false` to leave a work out |
| `year` | number | no | year of the project |
| `stack` | string[] | no | technologies used |
| `links` | `{ label, to }[]` | no | external links |

### work page body

A work page reads like a blog post: text and images alternate, telling and showing the project. The body uses `##` sections in this order, with `###` subsections as needed: `## Problem` (optional), `## Decisions`, `## Results` (left out when there are none). Write in first person, sentence case, and keep the meta `description` under 160 characters.

```md
## Problem

## Decisions

### A worker inside the request

## Results
```

Images live in `public/images/work/<slug>/`, named with their order and content (`01-home.png`, `02-features.png`). Sources are png masters; the site serves them as responsive webp at quality 90 (`workImageQuality` in `app/utils/workGallery.ts`).

The png masters stay in `public/` because the build converts them, but `public/.assetsignore` keeps them out of the cloudflare upload: every `images/work/*/*.png` is skipped except `og.png` and `cover.png`, which pages and structured data link to directly. Use exactly those two names.

Take screenshots in chrome devtools: device toolbar (`Ctrl+Shift+M`), responsive 1440 x 900, device pixel ratio 2, then `Ctrl+Shift+P` > capture screenshot. That gives a 2880 x 1800 png. Use the same size for every screenshot of a work, never jpg. Any ratio works in the cards. Group them with the `work-images` block, which breaks out of the text column to the wide container (63rem) as a two-column grid. Each `work-image` is a dark card with the image inset (5%), uncropped and rounded with the ui radius: half width and 4:3 by default, or full width and 7:3 with `wide` (4:3 on phones). `alt` is required. Vary the pattern between sections.

```md
::work-images
:work-image{src="/images/work/zeel-ai-studio/04-image-viewer.jpg" alt="Image viewer with the prompt and image details"}
:work-image{src="/images/work/zeel-ai-studio/05-edit-areas.jpg" alt="Edit mode with two marked areas"}
::

::work-images
:work-image{src="/images/work/zeel-ai-studio/06-color-grading.jpg" alt="Color grading with an adjusted versus original split" wide}
::
```

`cover` is a designed 3:2 png named `cover.png`, at least 2016px wide (2400x1600 recommended), stored next to the work's other images. The social image is `og.png` (1200x630) in the same folder. On the work page it sits above the title at full container width, rounded, not inset and not part of the slider. The home work card shows it too, filling a 3:2 card edge to edge. Clicking any body image opens a full-window slider (`WorkGallery`) with every body image in order, duplicates removed. The image fills the whole window; the counter and close button float over it. The slider has arrows, left/right keys, Esc, swipe and a counter, and shows each image whole, sized to the window (`sizes: 'sm:100vw lg:100vw xl:100vw'`, up to 2560px). Never start `sizes` with a value that has no breakpoint (`100vw`, `90vw sm:...`): nuxt image reads it as a 1px variant. Use a numeric breakpoint such as `320:90vw` for phones; nuxt image has no `xs` screen.

The slider loops: the arrows, keys and swipe wrap from the last image to the first and back. It only renders after a click, so its images are not in the prerendered html. `WorkGallery` registers their `/_ipx/` urls with `prerenderRoutes` at build time, so the webp files exist on the static host. Keep the slide image options in its `slideImage` object, which feeds both the `NuxtImg` and the prerendered urls. The prerendered urls must match the browser's urls exactly, including the order of the modifiers (`f_webp&w_640&q_90`), so `imageUrls` lists the modifiers in the same order as `NuxtImg` (`width`, `height`, `format`, `quality`). A different order gives a different file path that was never generated, so the request 404s.

Every work page, and the home page after the contact section, ends with a call to action (`AppCta`) as wide as the wide container: "Your next product / starts with me" on two lines with tight tracking over a violet `GradientAscii` background, with a "Book a free call" `SpecularButton` that opens `profile.booking`, or the contact section when it is empty.

A work page can show code instead of images: use code fences with a filename (` ```ts [nuxt.config.ts] `) and `::code-group` for tabs. Code blocks stay in the text column. See `docs/theming.md` for the font, colors and filename icons.

Works: Zeel AI Studio, Forrrow Agency (`forrrow-agency.md`, written, with cover and 15 screenshots), Sygen (`sygen.md`, written, with cover and 11 screenshots), Nuxt email module (`nuxt-email-module.md`, written from the module's readme and source, with cover and og image, no screenshots, code blocks instead). Its images live in `public/images/work/nuxt-email/`. Forrrow Agency links to the workers.dev preview until the final domain is live, and is written in third person (an exception to the first-person rule above) and names both founders, Razmik Matinyan and Ruzan Darbinyan. Its stack includes "Web design", which Zeel AI Studio has too.

The schema is provisional and will change once the owner provides real content.

### blog

Blog posts read like work pages, but their images are shown bare: no card, no inset, just the rounded image at its natural ratio.

- type: `page`
- source: `content/blog/*.md` with prefix `/blog`
- routes: `/blog` lists every post newest first (`app/pages/blog/index.vue`), `/blog/<file-name>` renders a post (`app/pages/blog/[slug].vue`)
- home: `HomeBlog` shows the four newest posts from the same `useBlogPosts` query and links to `/blog` when there are more

| field | type | required | description |
| --- | --- | --- | --- |
| `title` | string | yes | post title (sentence case) |
| `description` | string | yes | short summary, used for seo and under the title |
| `date` | date | yes | publish date (`2026-12-24`), sorts the index and shows as "December 24, 2026" |
| `draft` | boolean | no | `true` shows the post only in dev; production builds leave it out of the index, sitemap and prerender, and its url is a 404 |
| `cover` | string | no | designed 3:2 image, same rules as a work cover; shown on the index card and above the post title |
| `coverLink` | string | no | makes the post cover a link to this url (external urls open in a new tab); no hover change, only the pointer cursor |
| `ogImage` | string | no | 1200x630 social image; falls back to `/og.jpg` |
| `tags` | string[] | no | shown as badges under the meta |
| `links` | `{ label, to }[]` | no | external links, shown as a "Links" column in the meta as underlined text links without an arrow |
| `sitemap` | object | no | sitemap overrides, same as works; drafts are filtered out automatically |

The post meta shows the date and a reading time computed from the body (200 words per minute, at least 1 min, `app/utils/blogPost.ts`). Images live in `public/images/blog/<slug>/` with the same naming, format and `.assetsignore` rules as work images. Group them with `blog-images`, which breaks out to the wide container (63rem) as a two-column grid, top aligned. Each `blog-image` is half width by default or spans both columns with `wide`. `alt` is required. Clicking one opens the same `WorkGallery` slider as work pages.

```md
::blog-images
:blog-image{src="/images/blog/my-post/01-overview.png" alt="Overview of the dashboard" wide}
::

::blog-images
:blog-image{src="/images/blog/my-post/02-before.png" alt="The form before the change"}
:blog-image{src="/images/blog/my-post/03-after.png" alt="The form after the change"}
::
```

The index is a two-column grid of 3:2 cover cards (`BlogCard`) with the title under the cover. Clicking a card flies its cover into the post cover, like work cards. A post page ends with `AppCta`, and so does the index.

A post can show code instead of images, the same way as a work page: code fences with a filename (` ```bash [terminal] `), kept in the text column.

`public/.assetsignore` skips every `images/blog/*/*.png` except `og.png` and `cover.png`, the same as work images. Name the social image `og.png` and the cover `cover.png`.

Animated gifs work in `blog-image` too; they are served as is, not converted to webp, so keep them small.

Posts: Nuxt AI starter (`nuxt-ai-starter.md`, published 2026-12-24, code blocks plus one wide `demo.gif` of the setup wizard, copied from the repo's `ai/demo/demo.gif` (1280x760, about 490 KB), with `og.png` from the repo's 1280x640 social preview, and a 2400x1600 `cover.png` from the owner).

### home page data

Single-file `data` collections hold the text for each home page section, so content can be edited without touching components. Query them with `queryCollection('<name>').first()`.

| collection | file | contents |
| --- | --- | --- |
| `profile` | `content/profile.yml` | name, role, location, photo, cv path, `seo.description` (home meta description), `seo.imageAlt` (alt text of the default og image), `booking` (cal.com url for the header cta; empty scrolls to contact), bio, `reach` sentence, availability, hire text, contacts |
| `services` | `content/services.yml` | `items[]` with `title` and optional `description` |
| `experience` | `content/experience.yml` | `items[]` with role, company, `logo`, dates, summary, highlights and `platforms[]` |
| `ventures` | `content/ventures.yml` | companies the owner co-founded (Forrrow) with `logo` and optional `url`, kept separate from experience and projects |
| `projects` | `content/projects.yml` | personal projects (Sygen, Nuxt email module) with `category`, `logo` and optional `url` |
| `stack` | `content/stack.yml` | `groups[]` of `{ name, icon }`, icons from simple-icons |

The exact fields are defined in `content.config.ts`. Copy was drafted from the owner's cv and is pending review.

- `profile.reach` is a sentence with `{key}` placeholders. Each placeholder renders the contact with that `key` as an underlined inline link with its icon, showing `mention` if set, otherwise `label`. `{cv}` is reserved: it links to `profile.cv` and opens the pdf in a new tab.
- An entry `url` (experience, ventures, projects) links the title, with an arrow right after it. Extra links go in `links[]` below the description.
- Service titles stay short enough to fit on one line.
- `logo` fields take a path in `public/logos/` (raster files are served as webp, svgs stay svg) or a simple-icons name (`i-simple-icons-nuxt`). Icon logos can set `logoColor` (projects). When empty, the entry shows the first letter of its name in the logo tile. Logos must read well on the dark tile (the zeel logo is white for this reason).
- `profile.contacts[]` can set `logo` (a simple-icons brand logo). The footer shows `logo`, falling back to `icon`, in grey, turning white on hover.
- The public email on the site is `razmatinyan28@gmail.com`. Contact form messages go to `contact@razo.codes` instead (see `docs/deployment.md`).
- Work types are always listed in this order: full-time, remote, freelance. `profile.availability.types` renders in the intro as "Currently open to full-time, remote and freelance work."

## querying

```ts
const { data } = await useAsyncData('works', () =>
  queryCollection('works').order('order', 'ASC').all(),
)
```

## rules

- Text in content files uses sentence case and never all caps (see `RULES.md`).
- Quote yaml values (frontmatter and `.yml` files) that contain `: ` or start with a special character, otherwise yaml reads them as objects and the page shows `[object Object]`.
- Adding a collection or changing a schema is a decision to discuss with the owner first.
