<script setup lang="ts">
const { data: posts } = await useAsyncData('blog', () => {
	const query = queryCollection('blog')
		.order('date', 'DESC')
		.select('title', 'path', 'cover')

	return import.meta.dev ? query.all() : query.where('draft', '=', false).all()
})

useSeoMeta({
	title: 'Blog',
})

useSchemaOrg([
	defineWebPage({
		'@type': ['WebPage', 'CollectionPage'],
	}),
	defineBreadcrumb({
		itemListElement: [
			{ name: 'Home', item: '/' },
			{ name: 'Blog' },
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
				Blog
			</h1>
			<div
				data-reveal="stagger"
				class="grid gap-x-4 gap-y-10 sm:grid-cols-2"
			>
				<BlogCard
					v-for="(post, index) in posts"
					:key="post.path"
					:title="post.title"
					:path="post.path"
					:cover="post.cover"
					:priority="index === 0"
				/>
			</div>
		</PageSection>

		<AppCta class="mt-12" />
	</main>
</template>
