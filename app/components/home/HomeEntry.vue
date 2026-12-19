<script setup lang="ts">
defineProps<{
	title: string
	subtitle?: string
	meta?: string
	logo?: string
	logoColor?: string
	to?: string
	description?: string
	links?: { label: string, to: string }[]
}>()
</script>

<template>
	<div>
		<div class="flex items-start gap-4 sm:items-center">
			<div class="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-default bg-elevated">
				<UIcon
					v-if="logo?.startsWith('i-')"
					:name="logo"
					class="size-7"
					:style="{ color: logoColor }"
				/>
				<NuxtImg
					v-else-if="logo"
					:src="logo"
					:provider="imageProvider(logo)"
					:alt="`${title} logo`"
					width="48"
					height="48"
					densities="x1 x2"
					loading="lazy"
					class="size-full object-cover"
				/>
				<span
					v-else
					aria-hidden="true"
					class="text-lg font-semibold text-muted"
				>{{ title.charAt(0) }}</span>
			</div>
			<div class="min-w-0 flex-1">
				<h3 class="font-medium text-highlighted">
					<NuxtLink
						v-if="to"
						:to="to"
						:target="linkTarget(to)"
						class="inline-flex items-center gap-1 transition-colors hover:text-primary"
					>
						{{ title }}
						<UIcon
							name="i-ph-arrow-up-right"
							class="size-3.5"
						/>
					</NuxtLink>
					<template v-else>
						{{ title }}
					</template>
				</h3>
				<p
					v-if="subtitle"
					class="text-muted"
				>
					{{ subtitle }}
				</p>
			</div>
			<span
				v-if="meta"
				class="hidden shrink-0 text-muted sm:inline"
			>{{ meta }}</span>
		</div>

		<p
			v-if="description"
			class="mt-4 leading-relaxed text-muted"
		>
			{{ description }}
		</p>
		<ul
			v-if="links?.length"
			class="mt-2 flex flex-wrap gap-x-4 gap-y-1"
		>
			<li
				v-for="link in links"
				:key="link.to"
			>
				<NuxtLink
					:to="link.to"
					:target="linkTarget(link.to)"
					class="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-highlighted"
				>
					{{ link.label }}
					<UIcon
						name="i-ph-arrow-up-right"
						class="size-3"
					/>
				</NuxtLink>
			</li>
		</ul>
		<slot />
	</div>
</template>
