<script setup lang="ts">
const { data: profile } = await useProfile()

useSeoMeta({
	title: () => profile.value ? `${profile.value.name} · ${profile.value.role}` : 'Razmik Matinyan',
	description: () => profile.value?.bio[0],
})
</script>

<template>
	<main class="space-y-24 pt-40 sm:space-y-32 sm:pt-48">
		<HomeIntro />
		<HomeWork />
		<HomeServices />
		<HomeExperience />
		<HomeVentures />
		<HomeProjects />
		<HomeStack />
		<HomeGithub />
		<HomeContact />
	</main>
</template>
