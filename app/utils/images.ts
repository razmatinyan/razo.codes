export function imageProvider(src: string) {
	return /\.svg(?:$|[?#])/i.test(src) ? 'none' : undefined
}
