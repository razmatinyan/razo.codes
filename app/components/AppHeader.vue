<script setup lang="ts">
const sectionIds = headerNavigation.filter(item => !item.to).map(item => item.id)
const activeSection = useActiveSection(sectionIds)
const scrollToSection = useSectionScroll()
const { gsap } = useGsap()
const { data: profile } = await useProfile()
const route = useRoute()
const lenis = useLenis()

const logo = '/logo.svg'

const bookingUrl = computed(() => profile.value?.booking || undefined)

const activePage = computed(() =>
	headerNavigation.find(item => item.to && isWithinPath(route.path, item.to))?.id ?? '',
)
const currentItem = computed(() => activePage.value || activeSection.value)

const isMenuOpen = ref(false)

const menuItems = computed(() => [
	headerNavigation.map(item => ({
		label: item.label,
		active: currentItem.value === item.id,
		...item.to
			? { to: item.to }
			: { onSelect: () => scrollToSection(item.id) },
	})),
	[{
		label: 'Book a free call',
		color: 'primary' as const,
		to: bookingUrl.value,
		target: bookingUrl.value ? '_blank' : undefined,
		onSelect: () => {
			if (!bookingUrl.value) scrollToSection('contact')
		},
	}],
])

const itemsRef = useTemplateRef<HTMLElement>('items')
const indicatorRef = useTemplateRef<HTMLElement>('indicator')
const hoveredSection = ref('')

const highlightedSection = computed(() => hoveredSection.value || currentItem.value)

function navItemClass(id: string) {
	return highlightedSection.value === id ? 'text-highlighted' : 'text-muted'
}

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

function onLogoClick(event: MouseEvent) {
	if (route.path !== '/') return
	event.preventDefault()
	lenis.value?.scrollTo(0)
}

useReveal(useTemplateRef('header'))

onMounted(() => window.addEventListener('resize', snapIndicator, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('resize', snapIndicator))
</script>

<template>
	<header
		ref="header"
		class="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-between gap-1 px-4 sm:justify-center"
	>
		<NuxtLink
			to="/"
			aria-label="Home"
			data-reveal="item"
			class="pointer-events-auto flex items-center rounded-lg border border-default bg-default/80 p-1 backdrop-blur-md"
			@click="onLogoClick"
		>
			<span class="flex items-center rounded-md px-2 py-1.5 transition-colors hover:bg-elevated">
				<NuxtImg
					:src="logo"
					:provider="imageProvider(logo)"
					alt=""
					width="30"
					height="24"
					class="h-6 w-auto"
				/>
			</span>
		</NuxtLink>
		<div
			data-reveal="item"
			class="pointer-events-auto flex items-center rounded-lg border border-default bg-default/80 p-1 backdrop-blur-md sm:hidden"
		>
			<UDropdownMenu
				v-model:open="isMenuOpen"
				:items="menuItems"
				size="xl"
				:content="{ align: 'end', sideOffset: 16 }"
				:ui="{ content: 'min-w-56', item: 'px-3 py-2.5' }"
			>
				<UButton
					:icon="isMenuOpen ? 'i-ph-x' : 'i-ph-list'"
					color="neutral"
					variant="ghost"
					aria-label="Open menu"
					class="px-2 py-1.5"
				/>
			</UDropdownMenu>
		</div>
		<nav
			aria-label="Main"
			data-reveal="item"
			class="pointer-events-auto hidden items-center gap-1 rounded-lg border border-default bg-default/80 p-1 backdrop-blur-md sm:flex"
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
				<template
					v-for="item in headerNavigation"
					:key="item.id"
				>
					<NuxtLink
						v-if="item.to"
						:to="item.to"
						:data-nav-id="item.id"
						:aria-current="activePage === item.id ? 'page' : undefined"
						class="relative rounded-md px-2 py-1.5 text-sm font-medium transition-colors sm:px-3 sm:text-base"
						:class="navItemClass(item.id)"
						@mouseenter="hoveredSection = item.id"
						@focus="hoveredSection = item.id"
						@blur="hoveredSection = ''"
					>
						{{ item.label }}
					</NuxtLink>
					<a
						v-else
						:href="`/#${item.id}`"
						:data-nav-id="item.id"
						:aria-current="currentItem === item.id ? 'location' : undefined"
						class="relative rounded-md px-2 py-1.5 text-sm font-medium transition-colors sm:px-3 sm:text-base"
						:class="navItemClass(item.id)"
						@mouseenter="hoveredSection = item.id"
						@focus="hoveredSection = item.id"
						@blur="hoveredSection = ''"
						@click.prevent="scrollToSection(item.id)"
					>
						{{ item.label }}
					</a>
				</template>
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
