<script setup lang="ts">
const route = useRoute()

const { data: work } = await useAsyncData(route.path, () =>
	queryCollection('works').path(route.path).first(),
)

if (!work.value) {
	throw createError({ statusCode: 404, statusMessage: 'Work not found', fatal: true })
}

useSeoMeta({
	title: work.value.title,
	description: work.value.description,
	...work.value.ogImage && {
		ogImage: work.value.ogImage,
		ogImageAlt: work.value.title,
	},
})

useWorkSchema(work.value)

const revealedWork = computed(() => work.value && { ...work.value, body: revealFirstParagraph(work.value.body) })

const galleryImages = computed(() => work.value ? collectWorkImages(work.value.body) : [])
const isGalleryOpen = ref(false)
const galleryIndex = ref(0)

function openGallery(src: string) {
	galleryIndex.value = Math.max(0, galleryImages.value.findIndex(image => image.src === src))
	isGalleryOpen.value = true
}

provide(workGalleryKey, openGallery)
</script>

<template>
	<main
		v-if="work"
		class="space-y-12 pt-28"
	>
		<PageSection
			v-if="work.cover"
			wide
		>
			<NuxtImg
				:src="work.cover"
				:alt="work.title"
				:provider="imageProvider(work.cover)"
				width="1008"
				height="672"
				sizes="sm:100vw lg:1008px"
				:quality="workImageQuality"
				preload
				data-cover-flight
				data-reveal="item"
				class="aspect-3/2 w-full rounded-xl object-cover"
			/>
		</PageSection>

		<PageSection>
			<h1
				data-reveal="lines"
				class="text-2xl font-semibold text-highlighted"
			>
				{{ work.title }}
			</h1>
			<p
				data-reveal="lines"
				class="mt-2 text-muted"
			>
				{{ work.description }}
			</p>

			<dl
				data-reveal="item"
				class="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-base"
			>
				<div v-if="work.category">
					<dt class="text-muted">
						Type
					</dt>
					<dd class="mt-1 text-highlighted">
						{{ work.category }}
					</dd>
				</div>
				<div v-if="work.year">
					<dt class="text-muted">
						Year
					</dt>
					<dd class="mt-1 text-highlighted">
						{{ work.year }}
					</dd>
				</div>
				<div v-if="work.links?.length">
					<dt class="text-muted">
						Links
					</dt>
					<dd class="mt-1 flex flex-wrap gap-x-4 gap-y-1">
						<NuxtLink
							v-for="link in work.links"
							:key="link.to"
							:to="link.to"
							:target="linkTarget(link.to)"
							class="inline-flex items-center gap-1 text-highlighted transition-colors hover:text-primary"
						>
							{{ link.label }}
							<UIcon
								name="i-ph-arrow-up-right"
								class="size-3.5"
							/>
						</NuxtLink>
					</dd>
				</div>
			</dl>

			<ul
				v-if="work.stack?.length"
				data-reveal="item"
				class="mt-6 flex flex-wrap gap-1.5"
			>
				<li
					v-for="tech in work.stack"
					:key="tech"
				>
					<UBadge
						:label="tech"
						color="neutral"
						variant="subtle"
					/>
				</li>
			</ul>
		</PageSection>

		<PageSection>
			<ContentRenderer :value="revealedWork ?? work" />
		</PageSection>

		<AppCta class="mt-12" />

		<WorkGallery
			v-model:open="isGalleryOpen"
			v-model:index="galleryIndex"
			:images="galleryImages"
			:title="work.title"
		/>
	</main>
</template>
