<script setup lang="ts">
const route = useRoute()

const { data: post } = await useAsyncData(route.path, () =>
	queryCollection('blog').path(route.path).first(),
)

if (!post.value || !isPublishedPost(post.value)) {
	throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}

useSeoMeta({
	title: post.value.title,
	description: post.value.description,
	articlePublishedTime: new Date(post.value.date).toISOString(),
	articleTag: post.value.tags,
	...post.value.ogImage && {
		ogImage: post.value.ogImage,
		ogImageAlt: post.value.title,
	},
})

useBlogPostSchema(post.value)

const site = useSiteConfig()

const coverWrapper = computed(() => post.value?.coverLink ? resolveComponent('NuxtLink') : 'div')
const coverLinkProps = computed(() => {
	const to = post.value?.coverLink
	if (!to) return {}

	return { 'to': to, 'target': linkTarget(to), 'aria-label': `Open ${new URL(to, site.url).hostname}` }
})

const revealedPost = computed(() => post.value && { ...post.value, body: revealFirstParagraph(post.value.body) })
const readingTime = computed(() => post.value ? `${readingMinutes(post.value.body)} min read` : '')

const galleryImages = computed(() => post.value ? collectWorkImages(post.value.body) : [])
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
		v-if="post"
		class="space-y-12 pt-28"
	>
		<PageSection
			v-if="post.cover"
			wide
		>
			<component
				:is="coverWrapper"
				v-bind="coverLinkProps"
				class="block rounded-xl"
			>
				<NuxtImg
					:src="post.cover"
					:alt="post.title"
					:provider="imageProvider(post.cover)"
					width="1008"
					height="672"
					sizes="sm:100vw lg:1008px"
					:quality="workImageQuality"
					preload
					data-cover-flight
					data-reveal="item"
					class="aspect-3/2 w-full rounded-xl object-cover"
				/>
			</component>
		</PageSection>

		<PageSection>
			<h1
				data-reveal="lines"
				class="text-2xl font-semibold text-highlighted"
			>
				{{ post.title }}
			</h1>
			<p
				data-reveal="lines"
				class="mt-2 text-muted"
			>
				{{ post.description }}
			</p>

			<dl
				data-reveal="item"
				class="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-base"
			>
				<div>
					<dt class="text-muted">
						Published
					</dt>
					<dd class="mt-1 text-highlighted">
						<time :datetime="new Date(post.date).toISOString()">
							{{ formatPostDate(post.date) }}
						</time>
					</dd>
				</div>
				<div>
					<dt class="text-muted">
						Reading time
					</dt>
					<dd class="mt-1 text-highlighted">
						{{ readingTime }}
					</dd>
				</div>
				<div v-if="post.links?.length">
					<dt class="text-muted">
						Links
					</dt>
					<dd class="mt-1 flex flex-wrap gap-x-4 gap-y-1">
						<NuxtLink
							v-for="link in post.links"
							:key="link.to"
							:to="link.to"
							:target="linkTarget(link.to)"
							class="text-highlighted underline decoration-current/40 underline-offset-4 transition-colors hover:decoration-current"
						>
							{{ link.label }}
						</NuxtLink>
					</dd>
				</div>
			</dl>

			<ul
				v-if="post.tags?.length"
				data-reveal="item"
				class="mt-6 flex flex-wrap gap-1.5"
			>
				<li
					v-for="tag in post.tags"
					:key="tag"
				>
					<UBadge
						:label="tag"
						color="neutral"
						variant="subtle"
					/>
				</li>
			</ul>
		</PageSection>

		<PageSection>
			<ContentRenderer :value="revealedPost ?? post" />
		</PageSection>

		<AppCta class="mt-12" />

		<WorkGallery
			v-model:open="isGalleryOpen"
			v-model:index="galleryIndex"
			:images="galleryImages"
			:title="post.title"
		/>
	</main>
</template>
