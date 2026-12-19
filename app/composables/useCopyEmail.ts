export function useCopyEmail() {
	const toast = useToast()

	return async (email: string) => {
		try {
			await navigator.clipboard.writeText(email)
			toast.add({ title: 'Email copied', icon: 'i-ph-check-circle', color: 'success' })
		}
		catch {
			toast.add({ title: 'Could not copy email', icon: 'i-ph-warning-circle', color: 'error' })
		}
	}
}
