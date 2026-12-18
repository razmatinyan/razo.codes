import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default defineNuxtPlugin({
	name: 'gsap',
	setup() {
		gsap.registerPlugin(ScrollTrigger)
		gsap.ticker.lagSmoothing(0)

		return {
			provide: {
				gsap,
				ScrollTrigger,
			},
		}
	},
})
