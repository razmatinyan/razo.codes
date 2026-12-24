<script setup lang="ts">
const limit = 4
const { data: posts } = await useBlogPosts()
</script>

<template>
	<PageSection
		v-if="posts?.length"
		id="blog"
		label="Blog"
		wide
		reveal
	>
		<template
			v-if="posts.length > limit"
			#aside
		>
			<NuxtLink
				to="/blog"
				class="text-sm text-muted transition-colors hover:text-highlighted"
			>
				View all
			</NuxtLink>
		</template>
		<div
			data-reveal="stagger"
			class="grid gap-x-4 gap-y-10 sm:grid-cols-2"
		>
			<BlogCard
				v-for="post in posts.slice(0, limit)"
				:key="post.path"
				:title="post.title"
				:path="post.path"
				:cover="post.cover"
				heading="h3"
			/>
		</div>
	</PageSection>
</template>
