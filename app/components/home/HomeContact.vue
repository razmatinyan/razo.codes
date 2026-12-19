<script setup lang="ts">
const { data: profile } = await useProfile()
</script>

<template>
	<PageSection
		v-if="profile"
		id="contact"
		label="Contact"
	>
		<h3 class="text-base font-medium text-highlighted">
			{{ profile.hire.title }}
		</h3>
		<p
			v-for="paragraph in profile.hire.text"
			:key="paragraph"
			class="mt-3 text-base leading-relaxed text-muted"
		>
			{{ paragraph }}
		</p>

		<ContactForm class="mt-8" />
	</PageSection>
</template>
