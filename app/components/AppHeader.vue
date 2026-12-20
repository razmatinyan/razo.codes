<script setup lang="ts">
const sectionIds = sectionNavigation.map(item => item.id)
const activeSection = useActiveSection(sectionIds)
const scrollToSection = useSectionScroll()
const { gsap } = useGsap()
const { data: profile } = await useProfile()

const bookingUrl = computed(() => profile.value?.booking || undefined)

const itemsRef = useTemplateRef<HTMLElement>('items')
const indicatorRef = useTemplateRef<HTMLElement>('indicator')
const hoveredSection = ref('')

const highlightedSection = computed(() => hoveredSection.value || activeSection.value)

let isIndicatorVisible = false

function prefersReducedMotion() {
	return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function findItem(id: string) {
	return id ? itemsRef.value?.querySelector<HTMLElement>(`[data-nav-id="${id}"]`) : null
}

function moveIndicator(immediate = false) {
	const indicator = indicatorRef.value
	if (!indicator) return

	const item = findItem(highlightedSection.value)
	const duration = immediate || prefersReducedMotion() ? 0 : 0.35

	if (!item) {
		gsap.to(indicator, { autoAlpha: 0, duration, overwrite: true })
		isIndicatorVisible = false
		return
	}

	const position = { x: item.offsetLeft, width: item.offsetWidth }

	if (isIndicatorVisible) {
		gsap.to(indicator, { ...position, duration, ease: 'power3.out', overwrite: true })
	}
	else {
		gsap.set(indicator, position)
		gsap.to(indicator, { autoAlpha: 1, duration, overwrite: 'auto' })
	}

	isIndicatorVisible = true
}

const { context } = useGsap(() => {
	moveIndicator(true)
	document.fonts?.ready.then(snapIndicator)
}, itemsRef)

function snapIndicator() {
	context()?.add(() => moveIndicator(true))
}

watch(highlightedSection, () => {
	context()?.add(() => moveIndicator())
})

useReveal(useTemplateRef('header'))

onMounted(() => window.addEventListener('resize', snapIndicator, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('resize', snapIndicator))
</script>

<template>
	<header
		ref="header"
		class="pointer-events-none fixed inset-x-0 top-4 z-50 hidden justify-center sm:flex px-4"
	>
		<nav
			aria-label="Main"
			data-reveal="item"
			class="pointer-events-auto flex items-center gap-1 rounded-lg border border-default bg-default/80 p-1 backdrop-blur-md"
		>
			<div
				ref="items"
				class="relative flex items-center gap-1"
				@mouseleave="hoveredSection = ''"
			>
				<span
					ref="indicator"
					aria-hidden="true"
					class="pointer-events-none invisible absolute inset-y-0 left-0 rounded-md bg-elevated opacity-0"
				/>
				<a
					v-for="item in sectionNavigation"
					:key="item.id"
					:href="`/#${item.id}`"
					:data-nav-id="item.id"
					:aria-current="activeSection === item.id ? 'location' : undefined"
					class="relative rounded-md px-2 py-1.5 text-sm font-medium transition-colors sm:px-3 sm:text-base"
					:class="highlightedSection === item.id ? 'text-highlighted' : 'text-muted'"
					@mouseenter="hoveredSection = item.id"
					@focus="hoveredSection = item.id"
					@blur="hoveredSection = ''"
					@click.prevent="scrollToSection(item.id)"
				>
					{{ item.label }}
				</a>
			</div>
			<UButton
				label="Book a free call"
				color="primary"
				:to="bookingUrl"
				:target="bookingUrl ? '_blank' : undefined"
				class="hidden px-3 py-1.5 text-base font-medium sm:inline-flex"
				@click="bookingUrl || scrollToSection('contact')"
			/>
		</nav>
	</header>
</template>
