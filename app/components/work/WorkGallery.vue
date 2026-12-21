<script setup lang="ts">
const { images, title } = defineProps<{
	images: WorkGalleryImage[]
	title: string
}>()

const open = defineModel<boolean>('open', { default: false })
const index = defineModel<number>('index', { default: 0 })

const carousel = useTemplateRef('carousel')
const lenis = useLenis()

const counter = computed(() => `${index.value + 1} / ${images.length}`)

const slideImage = { sizes: 'sm:100vw lg:100vw xl:100vw', quality: workImageQuality }

const $img = useImage()

function imageUrls(src: string, { quality, ...options }: { quality: number, sizes: string }) {
	if (imageProvider(src)) return []

	const modifiers = { width: undefined, height: undefined, format: undefined, quality }
	const responsive = $img.getSizes(src, { ...options, modifiers })
	const srcsetUrls = responsive.srcset.split(', ').map(entry => entry.split(' ')[0] ?? '')

	return [responsive.src, ...srcsetUrls]
		.filter((url): url is string => !!url?.includes('/_ipx/'))
}

if (import.meta.server && import.meta.prerender) {
	const urls = images.flatMap(image => imageUrls(image.src, slideImage))
	prerenderRoutes([...new Set(urls)])
}

function onSelect(selected: number) {
	index.value = selected
}

function onKeydown(event: KeyboardEvent) {
	if (event.defaultPrevented) return
	if (event.key === 'ArrowLeft') carousel.value?.emblaApi?.scrollPrev()
	if (event.key === 'ArrowRight') carousel.value?.emblaApi?.scrollNext()
}

function lockPage() {
	lenis.value?.stop()
	document.addEventListener('keydown', onKeydown)
}

function unlockPage() {
	lenis.value?.start()
	document.removeEventListener('keydown', onKeydown)
}

watch(open, isOpen => isOpen ? lockPage() : unlockPage())

onBeforeUnmount(unlockPage)
</script>

<template>
	<UModal
		v-model:open="open"
		fullscreen
		:title="title"
		:description="`Image ${counter}`"
		:ui="{ content: 'divide-y-0 bg-default' }"
	>
		<template #content="{ close }">
			<div class="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
				<span class="rounded-md bg-default/70 px-2 py-1 text-sm text-muted tabular-nums backdrop-blur-md">
					{{ counter }}
				</span>
				<UButton
					icon="i-ph-x"
					color="neutral"
					variant="ghost"
					size="lg"
					aria-label="Close"
					class="pointer-events-auto bg-default/70 backdrop-blur-md"
					@click="close"
				/>
			</div>

			<UCarousel
				ref="carousel"
				v-slot="{ item }"
				:items="images"
				:start-index="index"
				arrows
				loop
				:prev="{ color: 'neutral', variant: 'outline', size: 'lg' }"
				:next="{ color: 'neutral', variant: 'outline', size: 'lg' }"
				class="h-full"
				:ui="{
					viewport: 'h-full',
					container: 'ms-0 h-full touch-pan-y touch-pinch-zoom',
					item: 'h-full ps-4 pe-4 sm:ps-20 sm:pe-20',
					prev: 'start-4 bg-default/80 sm:start-6',
					next: 'end-4 bg-default/80 sm:end-6',
				}"
				@select="onSelect"
			>
				<div class="relative size-full">
					<NuxtImg
						:src="item.src"
						:alt="item.alt"
						:provider="imageProvider(item.src)"
						v-bind="slideImage"
						class="absolute inset-0 m-auto h-auto max-h-full w-auto max-w-full rounded-md select-none"
						draggable="false"
					/>
				</div>
			</UCarousel>
		</template>
	</UModal>
</template>
