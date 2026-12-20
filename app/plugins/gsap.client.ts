import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

export default defineNuxtPlugin({
	name: 'gsap',
	setup() {
		gsap.registerPlugin(ScrollTrigger, SplitText)
		gsap.ticker.lagSmoothing(0)

		return {
			provide: {
				gsap,
				ScrollTrigger,
			},
		}
	},
})
