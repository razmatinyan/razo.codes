<script setup lang="ts">
const { data: works } = await useAsyncData('works', () =>
	queryCollection('works')
		.order('order', 'ASC')
		.select('title', 'description', 'path', 'category', 'cover')
		.all(),
)
</script>

<template>
	<PageSection
		id="work"
		label="Work"
		wide
		reveal
	>
		<div
			data-reveal="stagger"
			class="grid gap-x-4 gap-y-10 sm:grid-cols-2"
		>
			<WorkCard
				v-for="work in works"
				:key="work.path"
				:title="work.title"
				:description="work.description"
				:path="work.path"
				:category="work.category"
				:cover="work.cover"
			/>
		</div>
	</PageSection>
</template>
