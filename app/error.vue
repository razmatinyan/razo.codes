<script setup lang="ts">
import type { NuxtError } from '#app'

const { error } = defineProps<{ error: NuxtError }>()

const glowColors = ['#4c1d95', '#7c3aed', '#a78bfa', '#ede9fe']

const statusCode = computed(() => Number(error.statusCode) || 500)
const isNotFound = computed(() => statusCode.value === 404)

const title = computed(() => isNotFound.value ? 'Page not found' : 'Something went wrong')
const description = computed(() => isNotFound.value
	? 'The page you\'re looking for doesn\'t exist or has moved.'
	: 'An unexpected error occurred. Please try again in a moment.',
)

useSeoMeta({
	title,
	description,
})

function goHome(event: MouseEvent) {
	event.preventDefault()
	clearError({ redirect: '/' })
}
</script>

<template>
	<UApp :toaster="{ progress: false }">
		<AppSmoothScroll>
			<NuxtLayout>
				<main class="pt-28">
					<PageSection wide>
						<div class="relative isolate overflow-hidden rounded-xl border border-default">
							<div
								aria-hidden="true"
								class="absolute inset-0 -z-10"
							>
								<GradientAscii
									:colors="glowColors"
									shape="horizon"
								/>
							</div>
							<div class="flex min-h-[32rem] flex-col items-center justify-center px-6 py-24 text-center">
								<p
									data-reveal="lines"
									class="text-8xl leading-none font-semibold tracking-tight text-highlighted sm:text-[11rem]"
								>
									{{ statusCode }}
								</p>
								<h1
									data-reveal="lines"
									class="mt-6 text-3xl font-semibold tracking-tight text-highlighted sm:text-5xl"
								>
									{{ title }}
								</h1>
								<p
									data-reveal="lines"
									class="mt-3 max-w-md text-muted"
								>
									{{ description }}
								</p>
								<div
									data-reveal="item"
									class="mt-28"
								>
									<SpecularButton
										size="lg"
										:radius="4"
										to="/"
										@click="goHome"
									>
										Back to home
									</SpecularButton>
								</div>
							</div>
						</div>
					</PageSection>
				</main>
			</NuxtLayout>
		</AppSmoothScroll>
	</UApp>
</template>
