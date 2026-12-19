export function linkTarget(to: string) {
	return to.startsWith('http') ? '_blank' : undefined
}
