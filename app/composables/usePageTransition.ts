import type { TransitionProps } from 'vue'

export function usePageTransition(): TransitionProps {
	const { gsap } = useGsap()
	const lenis = useLenis()

	return {
		name: 'page',
		mode: 'out-in',
		css: false,
		onLeave(el, done) {
			gsap.to(el, {
				autoAlpha: 0,
				duration: 0.3,
				ease: 'power2.in',
				onComplete: done,
			})
		},
		onAfterLeave() {
			lenis.value?.scrollTo(0, { immediate: true, force: true })
		},
		onEnter(el, done) {
			gsap.fromTo(el, { autoAlpha: 0 }, {
				autoAlpha: 1,
				duration: 0.3,
				ease: 'power2.out',
				clearProps: 'opacity,visibility',
				onComplete: done,
			})
		},
	}
}
