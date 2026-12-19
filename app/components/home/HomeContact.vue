<script setup lang="ts">
const { data: profile } = await useProfile()
const copyEmail = useCopyEmail()

function isEmail(to: string) {
	return to.startsWith('mailto:')
}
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

		<dl class="mt-6 divide-y divide-default border-y border-default text-base">
			<div
				v-for="contact in profile.contacts"
				:key="contact.label"
				class="flex items-center justify-between gap-4 py-3"
			>
				<dt class="flex items-center gap-2 text-muted">
					<UIcon
						:name="contact.icon"
						class="size-4"
					/>
					{{ contact.label }}
				</dt>
				<dd class="flex min-w-0 items-center gap-1">
					<NuxtLink
						:to="contact.to"
						:target="linkTarget(contact.to)"
						class="truncate text-highlighted transition-colors hover:text-primary"
					>
						{{ contact.value }}
					</NuxtLink>
					<UButton
						v-if="isEmail(contact.to)"
						icon="i-ph-copy"
						color="neutral"
						variant="ghost"
						size="xs"
						aria-label="Copy email"
						@click="copyEmail(contact.value)"
					/>
				</dd>
			</div>
		</dl>

		<NuxtLink
			:to="profile.cv"
			external
			download
			class="mt-8 inline-flex flex-col items-center gap-2 text-muted transition-colors hover:text-primary"
		>
			<UIcon
				name="i-ph-file-text-light"
				class="size-12"
			/>
			<span class="font-medium">Download CV</span>
		</NuxtLink>
	</PageSection>
</template>
