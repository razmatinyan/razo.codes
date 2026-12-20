import type { WorksCollectionItem } from '@nuxt/content'

export function useWorkSchema(work: WorksCollectionItem) {
	const site = useSiteConfig()

	const absoluteUrl = (path: string) => new URL(path, site.url).href
	const workUrl = absoluteUrl(work.path)
	const workId = `${workUrl}#work`
	const image = work.ogImage ?? work.cover

	useSchemaOrg([
		defineWebPage({
			mainEntity: { '@id': workId },
		}),
		defineBreadcrumb({
			itemListElement: [
				{ name: 'Home', item: '/' },
				{ name: 'Work', item: '/#work' },
				{ name: work.title },
			],
		}),
		{
			'@type': 'CreativeWork',
			'@id': workId,
			'name': work.title,
			'description': work.description,
			'url': workUrl,
			'genre': work.category,
			'dateCreated': work.year ? String(work.year) : undefined,
			'keywords': work.stack?.join(', '),
			'image': image ? absoluteUrl(image) : undefined,
			'sameAs': (work.links ?? []).map(link => link.to).filter(to => to.startsWith('https://')),
			'author': { '@id': absoluteUrl('/#identity') },
		},
	])
}
