<script setup lang="ts">
const { data: profile } = await useProfile()

const placeholderPattern = /(\{\w+\})/

const workTypes = computed(() => (profile.value?.availability.types ?? []).map((type, index, types) => ({
	label: type.toLowerCase(),
	separator: index === types.length - 1 ? '' : index === types.length - 2 ? ' and ' : ', ',
})))

const reachSegments = computed(() => {
	if (!profile.value) return []

	const links = new Map(profile.value.contacts.map(contact => [contact.key, {
		label: contact.mention ?? contact.label,
		to: contact.to,
		icon: contact.icon,
		external: false,
		target: linkTarget(contact.to),
	}]))

	links.set('cv', {
		label: 'CV',
		to: profile.value.cv,
		icon: 'i-ph-file-text',
		external: true,
		target: '_blank',
	})

	return profile.value.reach
		.split(placeholderPattern)
		.filter(Boolean)
		.map((part) => {
			const key = part.match(/^\{(\w+)\}$/)?.[1]
			const link = key ? links.get(key) : undefined
			return link ? { link } : { text: part }
		})
})
</script>

<template>
	<PageSection v-if="profile">
		<div class="flex items-start gap-3 sm:items-center">
			<NuxtImg
				:src="profile.photo"
				:alt="profile.name"
				width="48"
				height="48"
				densities="x1 x2"
				preload
				data-reveal="item"
				class="size-12 rounded-full object-cover"
			/>
			<div>
				<h1
					data-reveal="lines"
					class="font-medium text-highlighted"
				>
					{{ profile.name }}
				</h1>
				<p
					data-reveal="lines"
					class="text-muted"
				>
					{{ profile.role }} · {{ profile.location }}
				</p>
			</div>
		</div>

		<div class="mt-6 space-y-4 leading-relaxed">
			<p
				v-for="(paragraph, index) in profile.bio"
				:key="index"
				data-reveal="lines"
				:class="index === 0 ? 'font-medium text-highlighted' : 'text-muted'"
			>
				{{ paragraph }}
			</p>
			<p
				v-if="workTypes.length"
				data-reveal="lines"
				class="text-muted"
			>
				Currently open to
				<template
					v-for="type in workTypes"
					:key="type.label"
				>
					<span
						class="font-medium text-highlighted"
						v-text="type.label"
					/><span v-text="type.separator" />
				</template>
				work.
			</p>
			<p
				data-reveal="lines"
				class="text-muted"
			>
				<template
					v-for="(segment, index) in reachSegments"
					:key="index"
				>
					<NuxtLink
						v-if="segment.link"
						:to="segment.link.to"
						:external="segment.link.external"
						:target="segment.link.target"
						class="group font-medium whitespace-nowrap text-highlighted transition-colors hover:text-primary"
					>
						<UIcon
							:name="segment.link.icon"
							class="mr-1 inline-block size-4 align-[-0.15em]"
						/>
						<span class="underline decoration-current/40 underline-offset-4 group-hover:decoration-current">{{ segment.link.label }}</span>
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
