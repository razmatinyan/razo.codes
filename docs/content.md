# content

Content is managed with nuxt content v3. Collections are defined in `content.config.ts`.

## collections

### works

Works are pieces of work shown in the selected work section, each with its own page. They are not the same as personal projects (ventures like Forrrow or Sygen), which get their own section.

- type: `page` (each file becomes a route)
- source: `content/works/*.md` with prefix `/work`
- route: `/work/<file-name>`, rendered by `app/pages/work/[slug].vue`

| field | type | required | description |
| --- | --- | --- | --- |
| `title` | string | yes | project title (sentence case) |
| `description` | string | yes | short summary, used for seo |
| `order` | number | no | sort order in selected work (ascending) |
| `cover` | string | no | path to the cover image in `public/` |
| `ogImage` | string | no | social preview image in `public/`, 1200x630; falls back to `/og.jpg` |
| `sitemap` | object | no | sitemap overrides (`lastmod`, `changefreq`, `priority`, `images`); set `sitemap: false` to leave a work out |
| `year` | number | no | year of the project |
| `stack` | string[] | no | technologies used |
| `links` | `{ label, to }[]` | no | external links |

`content/works/example.md` is a placeholder. Planned works: Zeel AI Studio, Forrrow website, Sygen, Nuxt email module.

The schema is provisional and will change once the owner provides real content.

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
- Adding a collection or changing a schema is a decision to discuss with the owner first.
