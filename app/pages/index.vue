<script setup lang="ts">
const { data: profile } = await useProfile()

useHead({
	titleTemplate: '%siteName %separator %s',
})

useSeoMeta({
	title: () => profile.value?.role,
	description: () => profile.value?.seo.description,
})

useSchemaOrg([
	defineWebPage({
		'@type': ['WebPage', 'ProfilePage'],
		'mainEntity': { '@id': new URL('/#identity', useSiteConfig().url).href },
	}),
])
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
		<HomeBlog />
		<HomeContact />
		<AppCta />
	</main>
</template>
