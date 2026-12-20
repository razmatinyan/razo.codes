import type { MinimarkNode } from '@nuxt/content'

export function revealFirstParagraph<T extends { value: MinimarkNode[] }>(body: T): T {
	const index = body.value.findIndex(node => typeof node !== 'string' && node[0] === 'p')
	if (index === -1) return body

	const [tag, props, ...children] = body.value[index] as Exclude<MinimarkNode, string>
	const value = body.value.with(index, [tag, { ...props, 'data-reveal': 'lines' }, ...children])

	return { ...body, value }
}
