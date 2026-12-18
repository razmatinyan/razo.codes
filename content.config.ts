import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
	collections: {
		projects: defineCollection({
			type: 'page',
			source: 'projects/*.md',
			schema: z.object({
				order: z.number().default(0),
				cover: z.string().optional(),
				year: z.number().optional(),
				stack: z.array(z.string()).default([]),
				links: z.array(z.object({
					label: z.string(),
					to: z.string(),
				})).default([]),
			}),
		}),
	},
})
