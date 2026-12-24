import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import type { MaybeRefOrGetter } from 'vue'

const revealStart = 'top 85%'

const lineReveal = {
	duration: 0.9,
	ease: 'power3.out',
	stagger: 0.06,
	offset: 60,
	blur: 'blur(8px)',
}

const itemReveal = {
	duration: 1,
	ease: 'power3.out',
	stagger: 0.1,
	offset: 32,
	blur: 'blur(12px)',
}

const sequenceSelector = '[data-reveal="lines"], [data-reveal="item"]'
const staggerSelector = '[data-reveal="stagger"]'

interface SequenceReveal {
	steps: () => number
	play: (delay: number) => void
}

function markReady(element: Element) {
	element.setAttribute('data-reveal-ready', '')
}

function prefersReducedMotion() {
	return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function createLineReveal(element: HTMLElement): SequenceReveal {
	let started = false
	let tween: gsap.core.Tween | undefined

	const split = SplitText.create(element, {
		type: 'lines',
		aria: 'none',
		autoSplit: true,
		onSplit(self) {
			tween = gsap.from(self.lines, {
				yPercent: lineReveal.offset,
				autoAlpha: 0,
				filter: lineReveal.blur,
				duration: lineReveal.duration,
				ease: lineReveal.ease,
				stagger: lineReveal.stagger,
				paused: !started,
				onComplete: () => self.revert(),
			})
			return tween
		},
	})

	markReady(element)

	return {
		steps: () => split.lines.length,
		play(delay) {
			gsap.delayedCall(delay, () => {
				started = true
				tween?.play()
			})
		},
	}
}

function createItemReveal(element: HTMLElement): SequenceReveal {
	const tween = gsap.from(element, {
		y: itemReveal.offset,
		autoAlpha: 0,
		filter: itemReveal.blur,
		duration: itemReveal.duration,
		ease: itemReveal.ease,
		paused: true,
		clearProps: 'transform,filter',
	})

	markReady(element)

	return {
		steps: () => 1,
		play: delay => tween.delay(delay).restart(true),
	}
}

function createSequenceReveal(element: HTMLElement) {
	return element.dataset.reveal === 'item' ? createItemReveal(element) : createLineReveal(element)
}

function isFlyingCover(element: HTMLElement) {
	return element.hasAttribute('data-cover-flight') && isCoverFlightActive()
}

function withoutFlyingCover(elements: HTMLElement[]) {
	return elements.filter((element) => {
		if (!isFlyingCover(element)) return true
		markReady(element)
		return false
	})
}

function revealSequence(root: HTMLElement) {
	const elements = withoutFlyingCover(gsap.utils.toArray<HTMLElement>(root.querySelectorAll(sequenceSelector)))
	if (!elements.length) return

	const reveals = new Map(elements.map(element => [element, createSequenceReveal(element)]))

	ScrollTrigger.batch(elements, {
		start: revealStart,
		once: true,
		onEnter(batch) {
			let delay = 0
			batch.forEach((element) => {
				const reveal = reveals.get(element as HTMLElement)
				if (!reveal) return
				reveal.play(delay)
				delay += reveal.steps() * lineReveal.stagger
			})
		},
	})
}

function revealStaggerGroup(container: HTMLElement) {
	const items = gsap.utils.toArray<HTMLElement>(container.children)

	gsap.set(items, {
		y: itemReveal.offset,
		autoAlpha: 0,
		filter: itemReveal.blur,
	})
	markReady(container)

	ScrollTrigger.batch(items, {
		start: revealStart,
		once: true,
		onEnter: batch => gsap.to(batch, {
			y: 0,
			autoAlpha: 1,
			filter: 'blur(0px)',
			duration: itemReveal.duration,
			ease: itemReveal.ease,
			stagger: itemReveal.stagger,
			clearProps: 'transform,filter',
		}),
	})
}

function createReveals(root: HTMLElement) {
	revealSequence(root)
	root.querySelectorAll<HTMLElement>(staggerSelector).forEach(revealStaggerGroup)
}

export function useReveal(scope: MaybeRefOrGetter<HTMLElement | null | undefined>) {
	return useGsap((self) => {
		const root = toValue(scope)
		if (!root || prefersReducedMotion()) return

		document.fonts.ready.then(() => {
			if (self.isReverted) return
			self.add(() => createReveals(root))
		})
	}, scope)
}
