<script setup lang="ts">
const { path, priority } = defineProps<{
	title: string
	description?: string
	path: string
	category?: string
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
			class="flex aspect-3/2 items-center justify-center overflow-hidden rounded-xl border border-default bg-elevated/50 transition-colors group-hover:bg-elevated"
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
