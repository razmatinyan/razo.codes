export function useStack() {
	return useAsyncData('stack', () => queryCollection('stack').first())
}
