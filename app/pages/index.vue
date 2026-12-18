<script setup lang="ts">
const { data: projects } = await useAsyncData('projects', () =>
	queryCollection('projects').order('order', 'ASC').select('title', 'path').all(),
)

useSeoMeta({
	title: 'Razmik Matinyan',
})
</script>

<template>
	<main>
		<h1>Razmik Matinyan</h1>
		<ul>
			<li
				v-for="project in projects"
				:key="project.path"
			>
				<NuxtLink :to="project.path">
					{{ project.title }}
				</NuxtLink>
			</li>
		</ul>
	</main>
</template>
