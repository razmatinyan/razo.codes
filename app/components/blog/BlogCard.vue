<script setup lang="ts">
const { path, priority, heading = 'h2' } = defineProps<{
	heading?: 'h2' | 'h3'
	title: string
	path: string
	cover?: string
	priority?: boolean
}>()

const frame = useTemplateRef('frame')

function onCardClick(event: MouseEvent) {
	if (!isPlainClick(event)) return

	queueCoverFlight(frame.value?.querySelector('img'), path)
}
</script>

<template>
	<NuxtLink
		:to="path"
		class="group block"
		@click="onCardClick"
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
		</div>
		<component
			:is="heading"
			class="mt-3 text-base font-medium text-highlighted"
		>
			{{ title }}
		</component>
	</NuxtLink>
</template>
