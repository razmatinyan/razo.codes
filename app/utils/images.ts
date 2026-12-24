export function imageProvider(src: string) {
	return /\.(?:svg|gif)(?:$|[?#])/i.test(src) ? 'none' : undefined
}
