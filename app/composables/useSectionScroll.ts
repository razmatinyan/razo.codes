export function useSectionScroll() {
	const lenis = useLenis()
	const route = useRoute()

	return (id: string) => {
		if (route.path !== '/') {
			return navigateTo({ path: '/', hash: `#${id}` })
		}

		if (lenis.value) {
			lenis.value.scrollTo(`#${id}`, { offset: -headerOffset })
			return
		}

		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
	}
}
