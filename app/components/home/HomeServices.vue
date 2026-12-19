<script setup lang="ts">
const { data: services } = await useAsyncData('services', () => queryCollection('services').first())
const { data: profile } = await useProfile()
</script>

<template>
	<PageSection
		v-if="services"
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
		<p
			v-if="profile"
			class="mt-6 text-base text-muted"
		>
			Ways to work together: {{ profile.availability.types.join(' · ') }}
		</p>
	</PageSection>
</template>
