import type { BlogCollectionItem } from '@nuxt/content'

export function useBlogPostSchema(post: BlogCollectionItem) {
	const site = useSiteConfig()

	const absoluteUrl = (path: string) => new URL(path, site.url).href
	const postUrl = absoluteUrl(post.path)
	const postId = `${postUrl}#post`
	const image = post.ogImage ?? post.cover
	const published = new Date(post.date).toISOString()

	useSchemaOrg([
		defineWebPage({
			mainEntity: { '@id': postId },
		}),
		defineBreadcrumb({
			itemListElement: [
				{ name: 'Home', item: '/' },
				{ name: 'Blog', item: '/blog' },
				{ name: post.title },
			],
		}),
		{
			'@type': 'BlogPosting',
			'@id': postId,
			'headline': post.title,
			'description': post.description,
			'url': postUrl,
			'datePublished': published,
			'keywords': post.tags?.join(', '),
			'image': image ? absoluteUrl(image) : undefined,
			'author': { '@id': absoluteUrl('/#identity') },
		},
	])
}
