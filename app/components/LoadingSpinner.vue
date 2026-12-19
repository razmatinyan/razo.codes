<script setup lang="ts">
withDefaults(defineProps<{
	label?: string
}>(), {
	label: 'Loading',
})
</script>

<template>
	<svg
		width="16"
		height="16"
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
		stroke="currentColor"
		role="status"
		:aria-label="label"
	>
		<circle
			cx="12"
			cy="12"
			r="9.5"
			fill="none"
			stroke-width="2"
			stroke-linecap="round"
		>
			<animateTransform
				attributeName="transform"
				type="rotate"
				from="0 12 12"
				to="360 12 12"
				dur="2s"
				repeatCount="indefinite"
			/>
			<animate
				attributeName="stroke-dasharray"
				values="0 150;42 150;42 150"
				keyTimes="0;0.5;1"
				dur="1.5s"
				repeatCount="indefinite"
			/>
			<animate
				attributeName="stroke-dashoffset"
				values="0;-16;-59"
				keyTimes="0;0.5;1"
				dur="1.5s"
				repeatCount="indefinite"
			/>
		</circle>
		<circle
			cx="12"
			cy="12"
			r="9.5"
			fill="none"
			opacity="0.1"
			stroke-width="2"
			stroke-linecap="round"
		/>
	</svg>
</template>
