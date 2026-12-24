interface NavigationItem {
	label: string
	id: string
	to?: string
}

export const headerNavigation: readonly NavigationItem[] = [
	{ label: 'Work', id: 'work', to: '/work' },
	{ label: 'Services', id: 'services' },
	{ label: 'Experience', id: 'experience' },
	{ label: 'Projects', id: 'projects' },
	{ label: 'Blog', id: 'blog', to: '/blog' },
	{ label: 'Contact', id: 'contact' },
]

export function isWithinPath(path: string, base: string) {
	return path === base || path.startsWith(`${base}/`)
}

export const headerOffset = 96
