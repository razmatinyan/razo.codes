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
		class="block w-full cursor-pointer overflow-hidden rounded-xl"
		:class="{ 'sm:col-span-2': wide }"
		@click="openGallery?.(src)"
	>
		<NuxtImg
			:src="src"
			:alt="alt"
			:provider="imageProvider(src)"
			:sizes="wide ? '320:100vw lg:1008px' : '320:100vw sm:50vw lg:496px'"
			:quality="workImageQuality"
			loading="lazy"
			class="block h-auto w-full"
		/>
	</button>
</template>
