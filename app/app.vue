<script setup lang="ts">
const pageTransition = usePageTransition()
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
