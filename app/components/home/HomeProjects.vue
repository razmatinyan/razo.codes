<script setup lang="ts">
const { data: projects } = await useAsyncData('projects', () => queryCollection('projects').first())
</script>

<template>
	<PageSection
		v-if="projects"
		id="projects"
		label="Projects"
	>
		<ul class="space-y-8">
			<li
				v-for="project in projects.items"
				:key="project.name"
			>
				<HomeEntry
					:title="project.name"
					:subtitle="project.category"
					:meta="project.status"
					:logo="project.logo"
					:to="project.url"
					:logo-color="project.logoColor"
					:description="project.description"
					:links="project.links"
				/>
			</li>
		</ul>
	</PageSection>
</template>
