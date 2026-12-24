import { gsap } from 'gsap'

interface FlightRect {
	left: number
	top: number
	width: number
	height: number
	radius: number
}

interface CoverFlight {
	clone: HTMLImageElement
	from: FlightRect
	to: FlightRect
	progress: number
	measureTarget?: () => FlightRect
	tween?: gsap.core.Tween
}

const flightMotion = {
	duration: 1,
	ease: 'power3.inOut',
}

const workCoverLayout = {
	maxWidthRem: 66,
	gutterRem: 1.5,
	topRem: 7,
	aspectRatio: 3 / 2,
}

const flightLayer = 40

let queuedCover: { image: HTMLImageElement, path: string } | undefined
let activeFlight: CoverFlight | undefined

function normalizePath(path: string) {
	return path.replace(/\/+$/, '') || '/'
}

function cornerRadius(element: Element) {
	return Number.parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0
}

function measureRect(element: Element, radius: number): FlightRect {
	const { left, top, width, height } = element.getBoundingClientRect()
	return { left, top, width, height, radius }
}

function estimateWorkCoverRect(radius: number): FlightRect {
	const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize)
	const viewportWidth = document.documentElement.clientWidth
	const containerWidth = Math.min(viewportWidth, workCoverLayout.maxWidthRem * rem)
	const width = containerWidth - workCoverLayout.gutterRem * rem * 2
	return {
		left: (viewportWidth - width) / 2,
		top: workCoverLayout.topRem * rem,
		width,
		height: width / workCoverLayout.aspectRatio,
		radius,
	}
}

function renderFlight(flight: CoverFlight) {
	if (flight.measureTarget) flight.to = flight.measureTarget()

	const rect = gsap.utils.interpolate(flight.from, flight.to, flight.progress)
	const scaleX = rect.width / flight.from.width
	const scaleY = rect.height / flight.from.height

	gsap.set(flight.clone, {
		x: rect.left - flight.from.left,
		y: rect.top - flight.from.top,
		scaleX,
		scaleY,
		borderRadius: `${rect.radius / scaleX}px / ${rect.radius / scaleY}px`,
	})
}

function createClone(source: HTMLImageElement, rect: FlightRect) {
	const clone = source.cloneNode() as HTMLImageElement
	clone.removeAttribute('class')
	clone.alt = ''
	clone.setAttribute('aria-hidden', 'true')

	gsap.set(clone, {
		position: 'fixed',
		left: rect.left,
		top: rect.top,
		width: rect.width,
		height: rect.height,
		margin: 0,
		objectFit: 'cover',
		transformOrigin: '0 0',
		borderRadius: rect.radius,
		zIndex: flightLayer,
		pointerEvents: 'none',
	})

	document.body.append(clone)
	return clone
}

async function sharpenClone(flight: CoverFlight, target: HTMLImageElement) {
	await target.decode()
	if (activeFlight !== flight || !target.currentSrc) return

	flight.clone.removeAttribute('srcset')
	flight.clone.removeAttribute('sizes')
	flight.clone.src = target.currentSrc
	await flight.clone.decode()
}

function removeFlight(flight: CoverFlight) {
	flight.tween?.kill()
	flight.clone.remove()
	if (activeFlight === flight) activeFlight = undefined
}

export function isCoverFlightActive() {
	return activeFlight !== undefined
}

export function isPlainClick(event: MouseEvent) {
	return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}

export function queueCoverFlight(image: HTMLImageElement | null | undefined, path: string) {
	if (!image || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
	queuedCover = { image, path: normalizePath(path) }
}

export function launchCoverFlight(path: string) {
	if (activeFlight) removeFlight(activeFlight)

	const source = queuedCover?.path === normalizePath(path) ? queuedCover.image : undefined
	queuedCover = undefined
	if (!source?.isConnected || !source.parentElement) return false

	const from = measureRect(source, cornerRadius(source.parentElement))
	const flight: CoverFlight = {
		clone: createClone(source, from),
		from,
		to: estimateWorkCoverRect(from.radius),
		progress: 0,
	}

	gsap.set(source, { autoAlpha: 0 })
	flight.tween = gsap.to(flight, {
		progress: 1,
		duration: flightMotion.duration,
		ease: flightMotion.ease,
		onUpdate: () => renderFlight(flight),
	})

	activeFlight = flight
	return true
}

export function landCoverFlight(page: Element) {
	const flight = activeFlight
	if (!flight) return

	const target = page.querySelector<HTMLImageElement>('[data-cover-flight]')
	if (!target) {
		removeFlight(flight)
		return
	}

	const targetRadius = cornerRadius(target)
	flight.measureTarget = () => measureRect(target, targetRadius)
	gsap.set(target, { autoAlpha: 0 })
	renderFlight(flight)

	const targetLoaded = sharpenClone(flight, target).catch(() => undefined)

	return Promise.all([flight.tween, targetLoaded]).then(() => {
		if (activeFlight !== flight) return
		gsap.set(target, { clearProps: 'opacity,visibility' })
		removeFlight(flight)
	})
}
