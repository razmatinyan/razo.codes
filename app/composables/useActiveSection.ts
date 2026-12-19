const activationRatio = 0.4

function isScrolledToBottom() {
	return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
}

function detectActiveSection(ids: readonly string[]) {
	const sections = ids
		.map(id => document.getElementById(id))
		.filter(section => section !== null)

	if (!sections.length) return ''

	if (isScrolledToBottom()) {
		return sections.at(-1)?.id ?? ''
	}

	const threshold = window.innerHeight * activationRatio
	const reached = sections.filter(section => section.getBoundingClientRect().top <= threshold)

	return reached.at(-1)?.id ?? ''
}

export function useActiveSection(ids: readonly string[]) {
	const activeSection = ref('')
	const nuxtApp = useNuxtApp()

	function update() {
		activeSection.value = detectActiveSection(ids)
	}

	onMounted(() => {
		update()
		window.addEventListener('scroll', update, { passive: true })
		window.addEventListener('resize', update, { passive: true })
	})

	onBeforeUnmount(() => {
		window.removeEventListener('scroll', update)
		window.removeEventListener('resize', update)
	})

	nuxtApp.hook('page:transition:finish', update)

	return readonly(activeSection)
}
