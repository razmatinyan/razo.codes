<script setup lang="ts">
const minThumbHeight = 48

const thumbRef = useTemplateRef<HTMLElement>('thumb')
const isScrollable = ref(false)
const isDragging = ref(false)

let thumbHeight = 0
let dragStartY = 0
let dragStartScroll = 0
let resizeObserver: ResizeObserver | undefined

const lenis = useLenis(updateThumb)

function readScroll() {
	const viewport = window.innerHeight
	const limit = lenis.value?.limit ?? document.documentElement.scrollHeight - viewport
	const scroll = lenis.value?.animatedScroll ?? window.scrollY
	return { viewport, limit, scroll }
}

function updateThumb() {
	const thumb = thumbRef.value
	if (!thumb) return

	const { viewport, limit, scroll } = readScroll()
	isScrollable.value = limit > 0
	if (limit <= 0) return

	thumbHeight = Math.max(minThumbHeight, viewport * viewport / (viewport + limit))
	const progress = Math.min(Math.max(scroll / limit, 0), 1)
	const offset = (viewport - thumbHeight) * progress

	thumb.style.height = `${thumbHeight}px`
	thumb.style.transform = `translate3d(0, ${offset}px, 0)`
}

function scrollToPosition(position: number) {
	if (lenis.value) {
		lenis.value.scrollTo(position, { immediate: true, force: true })
	}
	else {
		window.scrollTo(0, position)
	}
	updateThumb()
}

function onPointerDown(event: PointerEvent) {
	if (event.button !== 0) return
	event.preventDefault()
	thumbRef.value?.setPointerCapture(event.pointerId)
	isDragging.value = true
	dragStartY = event.clientY
	dragStartScroll = readScroll().scroll
}

function onPointerMove(event: PointerEvent) {
	if (!isDragging.value) return

	const { viewport, limit } = readScroll()
	const travel = viewport - thumbHeight
	if (travel <= 0) return

	scrollToPosition(dragStartScroll + (event.clientY - dragStartY) * limit / travel)
}

function onPointerUp(event: PointerEvent) {
	isDragging.value = false
	thumbRef.value?.releasePointerCapture(event.pointerId)
}

onMounted(() => {
	updateThumb()
	window.addEventListener('resize', updateThumb, { passive: true })
	resizeObserver = new ResizeObserver(updateThumb)
	resizeObserver.observe(document.body)
})

onBeforeUnmount(() => {
	window.removeEventListener('resize', updateThumb)
	resizeObserver?.disconnect()
})
</script>

<template>
	<div
		v-show="isScrollable"
		aria-hidden="true"
		class="pointer-events-none fixed inset-y-0 right-0 z-60 w-3 pointer-coarse:hidden"
	>
		<div
			ref="thumb"
			class="group pointer-events-auto absolute top-0 right-0 flex w-3 cursor-grab touch-none justify-center py-0.5 active:cursor-grabbing"
			@pointerdown="onPointerDown"
			@pointermove="onPointerMove"
			@pointerup="onPointerUp"
			@pointercancel="onPointerUp"
		>
			<span
				class="h-full rounded-sm transition-[width,background-color] duration-150"
				:class="isDragging ? 'w-2 bg-(--ui-text-dimmed)' : 'w-1.5 bg-accented group-hover:w-2 group-hover:bg-(--ui-text-dimmed)'"
			/>
		</div>
	</div>
</template>
