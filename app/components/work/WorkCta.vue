<script setup lang="ts">
const { data: profile } = await useProfile()
const scrollToSection = useSectionScroll()

const bookingUrl = computed(() => profile.value?.booking || undefined)

const glowColors = ['#4c1d95', '#7c3aed', '#a78bfa', '#ede9fe']

function onClick() {
	if (!bookingUrl.value) scrollToSection('contact')
}
</script>

<template>
	<div class="mx-auto max-w-264 px-6">
		<section class="relative isolate overflow-hidden rounded-xl border border-default">
			<div
				aria-hidden="true"
				class="absolute inset-0 -z-10"
			>
				<GradientAscii
					:colors="glowColors"
					shape="horizon"
				/>
			</div>
			<div class="flex min-h-[32rem] flex-col items-center justify-center gap-10 px-6 py-24 text-center">
				<h2 class="text-3xl font-semibold text-balance text-highlighted sm:text-5xl">
					Your next product starts with me
				</h2>
				<SpecularButton
					size="lg"
					:radius="4"
					:to="bookingUrl"
					target="_blank"
					@click="onClick"
				>
					Book a free call
				</SpecularButton>
			</div>
		</section>
	</div>
</template>
