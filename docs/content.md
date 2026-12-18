# content

Content is managed with nuxt content v3. Collections are defined in `content.config.ts`.

## collections

### projects

- type: `page` (each file becomes a route)
- source: `content/projects/*.md`
- route: `/projects/<file-name>`, rendered by `app/pages/projects/[slug].vue`

| field | type | required | description |
| --- | --- | --- | --- |
| `title` | string | yes | project title (sentence case) |
| `description` | string | yes | short summary, used for seo |
| `order` | number | no | sort order on the index (ascending) |
| `cover` | string | no | path to the cover image in `public/` |
| `year` | number | no | year of the project |
| `stack` | string[] | no | technologies used |
| `links` | `{ label, to }[]` | no | external links |

`content/projects/example.md` is a placeholder and will be replaced with real projects.

The schema is provisional and will change once the owner provides real content.

## querying

```ts
const { data } = await useAsyncData('projects', () =>
  queryCollection('projects').order('order', 'ASC').all(),
)
```

## rules

- Text in content files uses sentence case and never all caps (see `RULES.md`).
- Adding a collection or changing a schema is a decision to discuss with the owner first.
