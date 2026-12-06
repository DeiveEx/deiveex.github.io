import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.string() });

export const collections = {
	projects: defineCollection({
		loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
		schema: z.object({
			title: z.string(),
			/** Plain-text summary, used in cards and page meta. */
			description: z.string(),
			img: z.string(),
			img_alt: z.string().optional(),
			/** Position in the portfolio grid, lowest first. */
			order: z.number(),
			/** Featured projects also appear on the home page. */
			featured: z.boolean().default(false),
			tags: z.array(z.string()).default([]),
			/** Buttons on the project page, such as the Steam or itch.io page. */
			links: z.array(link).default([]),
		}),
	}),
};
