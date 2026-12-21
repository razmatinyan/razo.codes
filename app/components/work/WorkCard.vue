<script setup lang="ts">
const { path, priority, images = [] } = defineProps<{
	title: string
	description?: string
	path: string
	category?: string
	cover?: string
	images?: string[]
	priority?: boolean
}>()

const coverScale = 0.96
const hoverFade = 0.5
const slideFade = 0.5
const slideInterval = 1.5
const slideImage = { sizes: '320:90vw sm:45vw lg:460px', quality: workImageQuality }

const frame = useTemplateRef('frame')
const slides = useTemplateRef('slides')
const preparedCount = ref(0)
const isFirstSlideLoaded = ref(false)

const preparedImages = computed(() => images.slice(0, preparedCount.value))

let isHovered = false
let isShowing = false
let isLeaving = false
let currentSlide = 0
let nextSlideCall: gsap.core.Tween | undefined

prerenderWorkImages(images, slideImage)

const { gsap } = useGsap()

const { context } = useGsap(() => {
	gsap.set(slides.value, { autoAlpha: 0 })
}, frame)

function coverImage() {
	return frame.value?.querySelector('img')
}

function slideItems() {
	return gsap.utils.toArray<HTMLElement>(slides.value?.querySelectorAll('img') ?? [])
}

function prefersReducedMotion() {
	return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function prepareSlidesThrough(index: number) {
	preparedCount.value = Math.max(preparedCount.value, Math.min(index + 1, images.length))
}

function scheduleNextSlide() {
	nextSlideCall?.kill()
	if (images.length < 2) return

	nextSlideCall = gsap.delayedCall(slideInterval, () => crossfadeTo((currentSlide + 1) % images.length))
}

function crossfadeTo(index: number) {
	const items = slideItems()
	const next = items[index]
	if (!next) return scheduleNextSlide()

	gsap.to(items[currentSlide] ?? [], { autoAlpha: 0, duration: slideFade, overwrite: true })
	gsap.to(next, { autoAlpha: 1, duration: slideFade, overwrite: true })
	currentSlide = index
	prepareSlidesThrough(index + 1)
	scheduleNextSlide()
}

function resetSlides() {
	currentSlide = 0
	gsap.set(slideItems(), { autoAlpha: 0 })
}

function showSlideshow() {
	if (!isHovered || !isFirstSlideLoaded.value || isShowing) return

	isShowing = true
	context()?.add(() => {
		gsap.to(coverImage() ?? [], { scale: coverScale, autoAlpha: 0, duration: hoverFade, ease: 'power2.out', overwrite: true })
		gsap.to(slides.value, { autoAlpha: 1, duration: hoverFade, ease: 'power2.out', overwrite: true })
		slideItems().forEach((item, index) => gsap.set(item, { autoAlpha: index === currentSlide ? 1 : 0 }))
		prepareSlidesThrough(currentSlide + 1)
		scheduleNextSlide()
	})
}

function hideSlideshow() {
	nextSlideCall?.kill()
	if (!isShowing) return

	isShowing = false
	context()?.add(() => {
		gsap.to(coverImage() ?? [], { scale: 1, autoAlpha: 1, duration: hoverFade, ease: 'power2.out', overwrite: true })
		gsap.to(slides.value, { autoAlpha: 0, duration: hoverFade, ease: 'power2.out', overwrite: true, onComplete: resetSlides })
	})
}

function onPointerEnter(event: PointerEvent) {
	if (!images.length || isLeaving || event.pointerType !== 'mouse' || prefersReducedMotion()) return

	isHovered = true
	prepareSlidesThrough(1)
	showSlideshow()
}

function onPointerLeave() {
	isHovered = false
	hideSlideshow()
}

function onFirstSlideLoad(index: number) {
	if (index !== 0) return

	isFirstSlideLoaded.value = true
	showSlideshow()
}

function freezeCard() {
	isLeaving = true
	isHovered = false
	isShowing = false
	nextSlideCall?.kill()
	gsap.killTweensOf([coverImage(), slides.value])
	gsap.set(coverImage() ?? [], { clearProps: 'opacity,visibility,transform' })
	gsap.set(slides.value, { autoAlpha: 0 })
}

function onCardClick(event: MouseEvent) {
	if (!isPlainClick(event)) return

	freezeCard()
	queueCoverFlight(coverImage(), path)
}
</script>

<template>
	<NuxtLink
		:to="path"
		class="group block"
		@click="onCardClick"
		@pointerenter="onPointerEnter"
		@pointerleave="onPointerLeave"
	>
		<div
			ref="frame"
			class="relative flex aspect-3/2 items-center justify-center overflow-hidden rounded-xl border border-default bg-elevated/50 transition-colors group-hover:bg-elevated"
		>
			<NuxtImg
				v-if="cover"
				:src="cover"
				:provider="imageProvider(cover)"
				:alt="title"
				width="496"
				height="331"
				sizes="320:100vw sm:50vw lg:496px"
				:quality="workImageQuality"
				:loading="priority ? 'eager' : 'lazy'"
				:fetchpriority="priority ? 'high' : undefined"
				class="size-full object-cover"
			/>
			<span
				v-else
				class="text-base text-dimmed"
			>
				{{ title }}
			</span>
			<div
				v-if="images.length"
				ref="slides"
				aria-hidden="true"
				class="pointer-events-none absolute inset-[5%]"
			>
				<NuxtImg
					v-for="(image, index) in preparedImages"
					:key="image"
					:src="image"
					:provider="imageProvider(image)"
					alt=""
					v-bind="slideImage"
					loading="eager"
					class="invisible absolute inset-0 m-auto max-h-full max-w-full rounded-md opacity-0"
					@load="onFirstSlideLoad(index)"
				/>
			</div>
		</div>
		<div class="mt-3 flex items-baseline justify-between gap-4 text-base">
			<h3 class="font-medium text-highlighted">
				{{ title }}
			</h3>
			<span
				v-if="category"
				class="shrink-0 text-sm text-muted"
			>
				{{ category }}
			</span>
		</div>
		<p
			v-if="description"
			class="mt-1 text-base text-muted"
		>
			{{ description }}
		</p>
	</NuxtLink>
</template>
