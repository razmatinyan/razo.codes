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
			<div class="flex min-h-[32rem] flex-col items-center justify-center gap-14 px-6 py-24 text-center">
				<h2 class="text-4xl font-semibold tracking-tight text-highlighted sm:text-6xl">
					<span class="block">Your next product</span>
					<span class="block">starts with me</span>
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
