import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { MaybeRefOrGetter } from 'vue'

const pluginLoaders = {
	CustomEase: () => import('gsap/CustomEase'),
	Draggable: () => import('gsap/Draggable'),
	DrawSVGPlugin: () => import('gsap/DrawSVGPlugin'),
	Flip: () => import('gsap/Flip'),
	InertiaPlugin: () => import('gsap/InertiaPlugin'),
	MorphSVGPlugin: () => import('gsap/MorphSVGPlugin'),
	MotionPathPlugin: () => import('gsap/MotionPathPlugin'),
	Observer: () => import('gsap/Observer'),
	ScrambleTextPlugin: () => import('gsap/ScrambleTextPlugin'),
	ScrollToPlugin: () => import('gsap/ScrollToPlugin'),
	SplitText: () => import('gsap/SplitText'),
	TextPlugin: () => import('gsap/TextPlugin'),
} as const

type GsapPluginName = keyof typeof pluginLoaders
type GsapPluginModule<K extends GsapPluginName> = Awaited<ReturnType<typeof pluginLoaders[K]>>
type GsapPlugin<K extends GsapPluginName> = GsapPluginModule<K>[K & keyof GsapPluginModule<K>]

export async function loadGsapPlugin<K extends GsapPluginName>(name: K): Promise<GsapPlugin<K>> {
	const module = await pluginLoaders[name]()
	const plugin = (module as Record<string, unknown>)[name] as GsapPlugin<K>
	gsap.registerPlugin(plugin as object)
	return plugin
}

export function useGsap(
	setup?: gsap.ContextFunc,
	scope?: MaybeRefOrGetter<HTMLElement | null | undefined>,
) {
	let context: gsap.Context | undefined

	if (setup) {
		onMounted(() => {
			context = gsap.context(setup, toValue(scope) ?? undefined)
		})

		onBeforeUnmount(() => {
			context?.revert()
			context = undefined
		})
	}

	return {
		gsap,
		ScrollTrigger,
		loadPlugin: loadGsapPlugin,
		context: () => context,
	}
}
