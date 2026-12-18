<script setup lang="ts">
import type Lenis from 'lenis'
import type { LenisOptions } from 'lenis'

const { gsap, ScrollTrigger } = useGsap()
const nuxtApp = useNuxtApp()

const lenisRef = useTemplateRef<{ lenis?: Lenis }>('lenis')

const options: LenisOptions = {
	autoRaf: false,
	lerp: 0.1,
	smoothWheel: true,
}

watchEffect((onCleanup) => {
	const lenis = lenisRef.value?.lenis
	if (!lenis) return

	const raf = (time: number) => lenis.raf(time * 1000)
	const offScroll = lenis.on('scroll', ScrollTrigger.update)

	gsap.ticker.add(raf)

	onCleanup(() => {
		gsap.ticker.remove(raf)
		offScroll()
	})
})

nuxtApp.hook('page:transition:finish', () => {
	lenisRef.value?.lenis?.resize()
	ScrollTrigger.refresh()
})
</script>

<template>
	<VueLenis
		ref="lenis"
		root
		:options="options"
	/>
	<slot />
</template>
