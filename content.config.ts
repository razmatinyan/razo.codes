import { defineCollection, defineContentConfig, z } from '@nuxt/content'
import { defineSitemapSchema } from '@nuxtjs/seo/content'

const link = z.object({
	label: z.string(),
	to: z.string(),
})

export default defineContentConfig({
	collections: {
		works: defineCollection({
			type: 'page',
			source: {
				include: 'works/*.md',
				prefix: '/work',
			},
			schema: z.object({
				order: z.number().default(0),
				category: z.string().optional(),
				cover: z.string().optional(),
				ogImage: z.string().optional(),
				year: z.number().optional(),
				stack: z.array(z.string()).default([]),
				links: z.array(link).default([]),
				sitemap: defineSitemapSchema({ z, name: 'works' }),
			}),
		}),
		blog: defineCollection({
			type: 'page',
			source: {
				include: 'blog/*.md',
				prefix: '/blog',
			},
			schema: z.object({
				date: z.date(),
				draft: z.boolean().default(false),
				cover: z.string().optional(),
				coverLink: z.string().optional(),
				ogImage: z.string().optional(),
				tags: z.array(z.string()).default([]),
				links: z.array(link).default([]),
				sitemap: defineSitemapSchema({ z, name: 'blog', filter: post => !post.draft }),
			}),
		}),
		profile: defineCollection({
			type: 'data',
			source: 'profile.yml',
			schema: z.object({
				name: z.string(),
				role: z.string(),
				location: z.string(),
				photo: z.string(),
				cv: z.string(),
				booking: z.string().optional(),
				bio: z.array(z.string()),
				seo: z.object({
					description: z.string(),
					imageAlt: z.string(),
				}),
				reach: z.string(),
				availability: z.object({
					types: z.array(z.string()),
				}),
				hire: z.object({
					title: z.string(),
					text: z.array(z.string()),
				}),
				contacts: z.array(z.object({
					key: z.string(),
					label: z.string(),
					mention: z.string().optional(),
					logo: z.string().optional(),
					to: z.string(),
					icon: z.string(),
				})),
			}),
		}),
		services: defineCollection({
			type: 'data',
			source: 'services.yml',
			schema: z.object({
				items: z.array(z.object({
					title: z.string(),
					description: z.string().optional(),
				})),
			}),
		}),
		experience: defineCollection({
			type: 'data',
			source: 'experience.yml',
			schema: z.object({
				items: z.array(z.object({
					role: z.string(),
					company: z.string(),
					url: z.string().optional(),
					type: z.string(),
					logo: z.string().optional(),
					start: z.string(),
					end: z.string().optional(),
					summary: z.string(),
					highlights: z.array(z.string()).default([]),
					platforms: z.array(z.object({
						name: z.string(),
						url: z.string().optional(),
						date: z.string(),
						description: z.string(),
					})).default([]),
				})),
			}),
		}),
		ventures: defineCollection({
			type: 'data',
			source: 'ventures.yml',
			schema: z.object({
				items: z.array(z.object({
					name: z.string(),
					role: z.string(),
					url: z.string().optional(),
					logo: z.string().optional(),
					description: z.string(),
					status: z.string(),
					links: z.array(link).default([]),
				})),
			}),
		}),
		projects: defineCollection({
			type: 'data',
			source: 'projects.yml',
			schema: z.object({
				items: z.array(z.object({
					name: z.string(),
					category: z.string(),
					url: z.string().optional(),
					logo: z.string().optional(),
					logoColor: z.string().optional(),
					description: z.string(),
					status: z.string(),
					links: z.array(link).default([]),
				})),
			}),
		}),
		stack: defineCollection({
			type: 'data',
			source: 'stack.yml',
			schema: z.object({
				groups: z.array(z.object({
					label: z.string(),
					items: z.array(z.object({
						name: z.string(),
						icon: z.string(),
					})),
				})),
			}),
		}),
	},
})
