export default defineNuxtConfig({
	modules: [
		'@nuxt/eslint',
		'@nuxt/ui',
		'@nuxt/image',
		'@nuxtjs/seo',
		'@nuxt/content',
		'lenis/nuxt',
		'@nuxtjs/turnstile',
	],

	$development: {
		serverHandlers: [
			{ route: '/api/contact', method: 'post', handler: '~~/server/dev/contact.ts' },
		],
	},

	$production: {
		scripts: {
			registry: {
				googleTagManager: {
					id: 'GTM-TCK7S8JW',
					trigger: { interaction: ['scroll', 'pointerdown', 'pointermove', 'keydown', 'touchstart'] },
				},
			},
		},
	},

	devtools: { enabled: true },

	app: {
		head: {
			htmlAttrs: {
				lang: 'en',
				class: 'dark',
			},
			meta: [
				{ name: 'theme-color', content: '#09090b' },
				{ name: 'color-scheme', content: 'dark' },
			],
			link: [
				{ rel: 'icon', href: '/favicon.ico?v=2', sizes: '32x32' },
				{ rel: 'icon', href: '/logo.svg?v=2', type: 'image/svg+xml' },
				{ rel: 'apple-touch-icon', href: '/apple-touch-icon.png?v=2', sizes: '180x180' },
				{ rel: 'manifest', href: '/site.webmanifest?v=2' },
			],
			noscript: [
				{ innerHTML: '<style>[data-reveal], [data-reveal] > * { visibility: visible !important; }</style>' },
			],
		},
	},

	css: ['~/assets/css/main.css'],

	site: {
		url: 'https://razo.codes',
		name: 'Razmik Matinyan',
		separator: '·',
		defaultLocale: 'en',
	},

	content: {
		experimental: {
			sqliteConnector: 'native',
		},
	},

	ui: {
		colorMode: false,
	},

	runtimeConfig: {
		githubToken: '',
	},

	compatibilityDate: '2026-12-18',

	nitro: {
		preset: 'static',
		prerender: {
			crawlLinks: true,
			routes: ['/'],
		},
	},

	eslint: {
		config: {
			stylistic: {
				indent: 'tab',
				quotes: 'single',
				semi: false,
				arrowParens: false,
			},
			formatters: {
				css: true,
			},
		},
	},

	fonts: {
		defaults: {
			weights: [400, 500, 600, 700],
			styles: ['normal'],
			subsets: ['latin'],
		},
		families: [
			{ name: 'Inter', preload: true },
			{ name: 'JetBrains Mono', weights: [400, 500] },
		],
	},

	icon: {
		serverBundle: {
			collections: ['ph', 'simple-icons'],
		},
	},

	image: {
		format: ['webp'],
		none: {},
		ipx: {
			modifiers: {
				format: 'webp',
			},
		},
	},

	ogImage: false,

	skewProtection: false,
})
