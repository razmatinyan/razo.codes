const contributionsEndpoint = '/api/github-contributions'

async function fetchLatestContributions() {
	if (import.meta.dev) return null
	return $fetch<GithubContributions>(contributionsEndpoint).catch(() => null)
}

export function useGithubContributions() {
	const config = useRuntimeConfig()

	const result = useAsyncData('github-contributions', () => {
		if (import.meta.server) {
			return fetchGithubContributions(config.githubToken).catch(() => null)
		}
		return fetchLatestContributions()
	})

	onMounted(async () => {
		const latest = await fetchLatestContributions()
		if (latest) {
			result.data.value = latest
		}
	})

	return result
}
