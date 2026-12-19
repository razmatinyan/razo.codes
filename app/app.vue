<script setup lang="ts">
const pageTransition = usePageTransition()

const { data: profile } = await useProfile()
const { data: stack } = await useAsyncData('stack', () => queryCollection('stack').first())

useIdentitySchema(profile, stack)

useSeoMeta({
	ogImage: '/og.jpg',
	ogImageWidth: 1200,
	ogImageHeight: 630,
	ogImageAlt: () => profile.value?.seo.imageAlt,
	twitterCard: 'summary_large_image',
})
</script>

<template>
	<UApp :toaster="{ progress: false }">
		<AppSmoothScroll>
			<NuxtLayout>
				<NuxtPage :transition="pageTransition" />
			</NuxtLayout>
		</AppSmoothScroll>
	</UApp>
</template>
