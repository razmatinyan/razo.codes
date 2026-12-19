<script setup lang="ts">
const { data: ventures } = await useAsyncData('ventures', () => queryCollection('ventures').first())
</script>

<template>
	<PageSection
		v-if="ventures"
		label="Ventures"
	>
		<ul class="space-y-8">
			<li
				v-for="venture in ventures.items"
				:key="venture.name"
			>
				<HomeEntry
					:title="venture.name"
					:subtitle="venture.role"
					:meta="venture.status"
					:logo="venture.logo"
					:to="venture.url"
					:description="venture.description"
					:links="venture.links"
				/>
			</li>
		</ul>
	</PageSection>
</template>
