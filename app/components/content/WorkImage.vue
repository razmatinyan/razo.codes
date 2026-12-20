<script setup lang="ts">
const { src, alt, wide = false } = defineProps<{
	src: string
	alt: string
	wide?: boolean
}>()

const openGallery = inject(workGalleryKey, undefined)
</script>

<template>
	<button
		type="button"
		:aria-label="`Open image: ${alt}`"
		class="relative block w-full cursor-pointer overflow-hidden rounded-xl border border-default bg-elevated/50 transition-colors hover:bg-elevated"
		:class="wide ? 'aspect-4/3 sm:col-span-2 sm:aspect-7/3' : 'aspect-4/3'"
		@click="openGallery?.(src)"
	>
		<span class="absolute inset-[5%]">
			<NuxtImg
				:src="src"
				:alt="alt"
				:provider="imageProvider(src)"
				:sizes="wide ? '320:90vw sm:70vw lg:700px' : '320:90vw sm:45vw lg:460px'"
				:quality="workImageQuality"
				loading="lazy"
				class="absolute inset-0 m-auto max-h-full max-w-full rounded-md"
			/>
		</span>
	</button>
</template>
