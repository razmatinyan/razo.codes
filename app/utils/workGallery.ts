import type { MinimarkNode } from '@nuxt/content'
import type { InjectionKey } from 'vue'

export interface WorkGalleryImage {
	src: string
	alt: string
}

export const workImageQuality = 90

export const workGalleryKey: InjectionKey<(src: string) => void> = Symbol('work-gallery')

function findWorkImages(nodes: MinimarkNode[]): WorkGalleryImage[] {
	return nodes.flatMap((node) => {
		if (typeof node === 'string') return []

		const [tag, props, ...children] = node

		if (tag === 'work-image' && typeof props.src === 'string') {
			return [{ src: props.src, alt: String(props.alt ?? '') }]
		}

		return findWorkImages(children)
	})
}

export function collectWorkImages(body: { value: MinimarkNode[] }) {
	const images = findWorkImages(body.value)

	return images.filter((image, index) => images.findIndex(other => other.src === image.src) === index)
}
