import type { MinimarkNode } from '@nuxt/content'
import type { InjectionKey } from 'vue'

export interface WorkGalleryImage {
	src: string
	alt: string
}

export const workImageQuality = 90

export interface WorkImageOptions {
	sizes: string
	quality: number
}

export function prerenderWorkImages(sources: string[], { quality, ...options }: WorkImageOptions) {
	if (!import.meta.server || !import.meta.prerender) return

	const $img = useImage()
	const modifiers = { width: undefined, height: undefined, format: undefined, quality }

	const urls = sources.flatMap((src) => {
		if (imageProvider(src)) return []

		const responsive = $img.getSizes(src, { ...options, modifiers })
		const srcsetUrls = responsive.srcset.split(', ').map(entry => entry.split(' ')[0] ?? '')

		return [responsive.src, ...srcsetUrls]
			.filter((url): url is string => !!url?.includes('/_ipx/'))
	})

	prerenderRoutes([...new Set(urls)])
}

export const workGalleryKey: InjectionKey<(src: string) => void> = Symbol('work-gallery')

const galleryImageTags = new Set(['work-image', 'blog-image'])

function findWorkImages(nodes: MinimarkNode[]): WorkGalleryImage[] {
	return nodes.flatMap((node) => {
		if (typeof node === 'string') return []

		const [tag, props, ...children] = node

		if (galleryImageTags.has(tag) && typeof props.src === 'string') {
			return [{ src: props.src, alt: String(props.alt ?? '') }]
		}

		return findWorkImages(children)
	})
}

export function collectWorkImages(body: { value: MinimarkNode[] }) {
	const images = findWorkImages(body.value)

	return images.filter((image, index) => images.findIndex(other => other.src === image.src) === index)
}
