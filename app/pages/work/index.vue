<script setup lang="ts">
const { data: works } = await useWorks()

useSeoMeta({
	title: 'Work',
})

useSchemaOrg([
	defineWebPage({
		'@type': ['WebPage', 'CollectionPage'],
	}),
	defineBreadcrumb({
		itemListElement: [
			{ name: 'Home', item: '/' },
			{ name: 'Work' },
		],
	}),
])
</script>

<template>
	<main class="space-y-12 pt-28">
		<PageSection wide>
			<h1
				data-reveal="lines"
				class="mb-8 text-2xl font-semibold text-highlighted"
			>
				Work
			</h1>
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

		<AppCta class="mt-12" />
	</main>
</template>
