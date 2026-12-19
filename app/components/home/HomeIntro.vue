<script setup lang="ts">
const { data: profile } = await useProfile()

const placeholderPattern = /(\{\w+\})/

const reachSegments = computed(() => {
	if (!profile.value) return []

	const contacts = new Map(profile.value.contacts.map(contact => [contact.key, contact]))

	return profile.value.reach
		.split(placeholderPattern)
		.filter(Boolean)
		.map((part) => {
			const key = part.match(/^\{(\w+)\}$/)?.[1]
			const contact = key ? contacts.get(key) : undefined
			return contact ? { contact } : { text: part }
		})
})
</script>

<template>
	<PageSection v-if="profile">
		<div class="flex items-center gap-3">
			<NuxtImg
				:src="profile.photo"
				:alt="profile.name"
				width="48"
				height="48"
				densities="x1 x2"
				preload
				class="size-12 rounded-full object-cover"
			/>
			<div>
				<h1 class="font-medium text-highlighted">
					{{ profile.name }}
				</h1>
				<p class="text-muted">
					{{ profile.role }} · {{ profile.location }}
				</p>
			</div>
		</div>

		<div class="mt-6 space-y-4 leading-relaxed">
			<p
				v-for="(paragraph, index) in profile.bio"
				:key="index"
				:class="index === 0 ? 'font-medium text-highlighted' : 'text-muted'"
			>
				{{ paragraph }}
			</p>
			<p class="text-muted">
				<template
					v-for="(segment, index) in reachSegments"
					:key="index"
				>
					<NuxtLink
						v-if="segment.contact"
						:to="segment.contact.to"
						:target="linkTarget(segment.contact.to)"
						class="font-medium whitespace-nowrap text-highlighted underline decoration-current/40 underline-offset-4 transition-colors hover:text-primary hover:decoration-current"
					>
						<UIcon
							:name="segment.contact.icon"
							class="inline-block size-4 align-[-0.15em]"
						/>
						{{ segment.contact.mention ?? segment.contact.label }}
					</NuxtLink>
					<span
						v-else
						v-text="segment.text"
					/>
				</template>
			</p>
		</div>
	</PageSection>
</template>
