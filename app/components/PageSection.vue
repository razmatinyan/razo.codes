<script setup lang="ts">
const { reveal = false } = defineProps<{
	id?: string
	label?: string
	wide?: boolean
	reveal?: boolean
}>()

const labelReveal = computed(() => reveal ? 'lines' : undefined)

useReveal(useTemplateRef('root'))
</script>

<template>
	<section
		:id="id"
		ref="root"
		class="scroll-mt-24"
	>
		<div
			v-if="wide"
			class="mx-auto max-w-264 px-6"
		>
			<div
				v-if="label || $slots.aside"
				class="mb-4 flex items-baseline justify-between gap-4 text-base"
			>
				<h2
					v-if="label"
					:data-reveal="labelReveal"
					class="text-muted"
				>
					{{ label }}
				</h2>
				<slot name="aside" />
			</div>
			<slot />
		</div>
		<div
			v-else
			class="mx-auto grid max-w-264 gap-4 px-6 md:grid-cols-[1fr_minmax(0,42rem)_1fr] md:gap-x-10"
		>
			<h2
				v-if="label"
				:data-reveal="labelReveal"
				class="text-base text-muted md:text-right"
			>
				{{ label }}
			</h2>
			<div class="min-w-0 md:col-start-2">
				<slot />
			</div>
		</div>
	</section>
</template>
