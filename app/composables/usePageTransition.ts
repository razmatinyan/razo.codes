import type { TransitionProps } from 'vue'

const fade = {
	duration: 0.3,
	leaveEase: 'power2.in',
	enterEase: 'power2.out',
}

export function usePageTransition(): TransitionProps {
	const { gsap } = useGsap()
	const lenis = useLenis()
	const router = useRouter()

	return {
		name: 'page',
		mode: 'out-in',
		css: false,
		onLeave(el, done) {
			launchCoverFlight(router.currentRoute.value.path)
			gsap.to(el, {
				autoAlpha: 0,
				duration: fade.duration,
				ease: fade.leaveEase,
				onComplete: done,
			})
		},
		onAfterLeave() {
			lenis.value?.scrollTo(0, { immediate: true, force: true })
		},
		onEnter(el, done) {
			const pageFade = gsap.fromTo(el, { autoAlpha: 0 }, {
				autoAlpha: 1,
				duration: fade.duration,
				ease: fade.enterEase,
				clearProps: 'opacity,visibility',
			})
			Promise.all([pageFade, landCoverFlight(el)]).then(() => done())
		},
	}
}
