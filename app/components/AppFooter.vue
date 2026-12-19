<script setup lang="ts">
const { data: profile } = await useProfile()

const cvLabel = 'Resume / CV'

const labeledLinks = computed(() => {
	if (!profile.value) return []
	const email = profile.value.contacts.find(contact => contact.key === 'email')
	return [
		...(email ? [{ key: email.key, label: emailAddress(email.to), to: email.to, icon: email.logo ?? email.icon, external: false }] : []),
		{ key: 'cv', label: cvLabel, to: profile.value.cv, icon: 'i-ph-file-text', external: true },
	]
})

const iconContacts = computed(() => profile.value?.contacts.filter(contact => contact.key !== 'email') ?? [])

function emailAddress(to: string) {
	return to.replace(/^mailto:/, '')
}
</script>

<template>
	<footer class="mx-auto mt-32 max-w-264 px-6 pb-12">
		<div class="flex items-center gap-4">
			<span class="h-px flex-1 bg-(--ui-border)" />
			<ul
				v-if="profile"
				class="flex items-center gap-2"
			>
				<li
					v-for="link in labeledLinks"
					:key="link.key"
				>
					<UButton
						:to="link.to"
						:external="link.external"
						:target="link.external ? '_blank' : undefined"
						color="neutral"
						variant="outline"
						size="lg"
						:aria-label="link.label"
						class="text-base/5 text-muted hover:text-highlighted max-sm:px-2"
					>
						<template #leading>
							<UIcon
								:name="link.icon"
								class="size-5"
							/>
						</template>
						<span class="hidden sm:inline">{{ link.label }}</span>
					</UButton>
				</li>
				<li
					v-for="contact in iconContacts"
					:key="contact.key"
				>
					<UTooltip
						:text="contact.mention ?? contact.label"
						:delay-duration="0"
					>
						<UButton
							:to="contact.to"
							:target="linkTarget(contact.to)"
							color="neutral"
							variant="outline"
							size="lg"
							square
							:aria-label="contact.label"
							class="text-muted hover:text-highlighted"
						>
							<template #leading>
								<UIcon
									:name="contact.logo ?? contact.icon"
									class="size-5"
								/>
							</template>
						</UButton>
					</UTooltip>
				</li>
			</ul>
			<span class="h-px flex-1 bg-(--ui-border)" />
		</div>
	</footer>
</template>
