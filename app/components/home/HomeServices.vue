<script setup lang="ts">
const { data: services } = await useAsyncData('services', () => queryCollection('services').first())
</script>

<template>
	<PageSection
		v-if="services"
		id="services"
		label="Services"
	>
		<ul class="grid gap-x-6 gap-y-2 text-base font-medium text-highlighted sm:grid-cols-2">
			<li
				v-for="service in services.items"
				:key="service.title"
			>
				{{ service.title }}
			</li>
		</ul>
	</PageSection>
</template>
