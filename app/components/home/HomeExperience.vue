<script setup lang="ts">
const { data: experience } = await useAsyncData('experience', () => queryCollection('experience').first())
</script>

<template>
	<PageSection
		v-if="experience"
		id="experience"
		label="Experience"
	>
		<ol class="divide-y divide-default">
			<li
				v-for="item in experience.items"
				:key="`${item.company}-${item.start}`"
				class="py-8 first:pt-0 last:pb-0"
			>
				<HomeEntry
					:title="item.company"
					:subtitle="`${item.role} · ${item.type}`"
					:meta="`${item.start} – ${item.end ?? 'Now'}`"
					:logo="item.logo"
					:to="item.url"
					:description="item.summary"
				>
					<ul
						v-if="item.highlights?.length"
						class="mt-3 list-disc space-y-1.5 pl-4 leading-relaxed text-muted marker:text-dimmed"
					>
						<li
							v-for="highlight in item.highlights"
							:key="highlight"
						>
							{{ highlight }}
						</li>
					</ul>

					<ul
						v-if="item.platforms?.length"
						class="mt-6 space-y-4 border-l border-default pl-4"
					>
						<li
							v-for="platform in item.platforms"
							:key="platform.name"
						>
							<div class="flex items-baseline justify-between gap-4">
								<NuxtLink
									v-if="platform.url"
									:to="platform.url"
									target="_blank"
									class="inline-flex items-center gap-1 font-medium text-highlighted transition-colors hover:text-primary"
								>
									{{ platform.name }}
									<UIcon
										name="i-ph-arrow-up-right"
										class="size-3.5"
									/>
								</NuxtLink>
								<span
									v-else
									class="font-medium text-highlighted"
								>{{ platform.name }}</span>
								<span class="hidden shrink-0 text-sm text-muted sm:inline">{{ platform.date }}</span>
							</div>
							<p class="mt-1 leading-relaxed text-muted">
								{{ platform.description }}
							</p>
						</li>
					</ul>
				</HomeEntry>
			</li>
		</ol>
	</PageSection>
</template>
