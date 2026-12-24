import type { MinimarkNode } from '@nuxt/content'

const wordsPerMinute = 200

const postDateFormat = new Intl.DateTimeFormat('en', {
	day: 'numeric',
	month: 'long',
	year: 'numeric',
	timeZone: 'UTC',
})

function countWords(nodes: MinimarkNode[]): number {
	return nodes.reduce((total, node) => {
		if (typeof node === 'string') return total + (node.match(/\S+/g)?.length ?? 0)

		const [, , ...children] = node
		return total + countWords(children)
	}, 0)
}

export function readingMinutes(body: { value: MinimarkNode[] }) {
	return Math.max(1, Math.ceil(countWords(body.value) / wordsPerMinute))
}

export function formatPostDate(date: string | Date) {
	return postDateFormat.format(new Date(date))
}

export function isPublishedPost(post: { draft?: boolean }) {
	return import.meta.dev || !post.draft
}
