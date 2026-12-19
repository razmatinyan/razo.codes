<script setup lang="ts">
const { data: profile } = await useProfile()

const year = new Date().getFullYear()
</script>

<template>
	<footer class="mx-auto mt-32 max-w-264 px-6 pb-12">
		<div class="grid md:grid-cols-[1fr_minmax(0,42rem)_1fr] md:gap-x-10">
			<div class="flex flex-col gap-4 border-t border-default pt-8 text-base sm:flex-row sm:items-center sm:justify-between md:col-start-2">
				<p class="text-muted">
					© {{ year }} {{ profile?.name }}
				</p>
				<ul
					v-if="profile"
					class="flex flex-wrap gap-x-4 gap-y-2"
				>
					<li
						v-for="contact in profile.contacts"
						:key="contact.label"
					>
						<NuxtLink
							:to="contact.to"
							:target="linkTarget(contact.to)"
							class="text-muted transition-colors hover:text-highlighted"
						>
							{{ contact.label }}
						</NuxtLink>
					</li>
				</ul>
			</div>
		</div>
	</footer>
</template>
