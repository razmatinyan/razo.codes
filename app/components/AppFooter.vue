<script setup lang="ts">
const { data: profile } = await useProfile()

const emailContact = computed(() => profile.value?.contacts.find(contact => contact.key === 'email'))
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
				<li v-if="emailContact">
					<UButton
						:to="emailContact.to"
						color="neutral"
						variant="outline"
						size="lg"
						:aria-label="emailContact.label"
						class="text-base text-muted hover:text-highlighted"
					>
						<template #leading>
							<UIcon
								:name="emailContact.logo ?? emailContact.icon"
								class="size-5"
							/>
						</template>
						<span class="hidden sm:inline">{{ emailAddress(emailContact.to) }}</span>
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
