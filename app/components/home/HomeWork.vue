<script setup lang="ts">
const { data: works } = await useWorks()
</script>

<template>
	<PageSection
		id="work"
		label="Selected Work"
		wide
		reveal
	>
		<div
			data-reveal="stagger"
			class="grid gap-x-4 gap-y-10 sm:grid-cols-2"
		>
			<WorkCard
				v-for="(work, index) in works"
				:key="work.path"
				:title="work.title"
				:description="work.description"
				:path="work.path"
				:category="work.category"
				:cover="work.cover"
				:images="work.images"
				:priority="index === 0"
			/>
		</div>
	</PageSection>
</template>
