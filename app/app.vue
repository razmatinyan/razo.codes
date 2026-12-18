<script setup lang="ts">
const pageTransition = usePageTransition()
</script>

<template>
	<UApp>
		<AppSmoothScroll>
			<NuxtLayout>
				<NuxtPage :transition="pageTransition" />
			</NuxtLayout>
		</AppSmoothScroll>
	</UApp>
</template>
