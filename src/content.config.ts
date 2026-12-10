import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PROJECT_TYPES } from './consts';
import { PROJECT_STATUS } from './consts';

const link = z.object({ label: z.string(), url: z.string() });

export const collections = {
	projects: defineCollection({
		// One folder per project: src/content/projects/<slug>/index.md, next to its images.
		loader: glob({
			base: './src/content/projects',
			pattern: '*/index.md',
			// Use the folder name, so `guildrun/index.md` is served at `/portfolio/guildrun/`.
			generateId: ({ entry }) => entry.split('/')[0],
		}),
		schema: ({ image }) =>
			z.object({
				title: z.string(),
				/** Plain-text summary, used in cards and page meta. */
				description: z.string(),
				/** Card and page image, relative to the project folder (e.g. `./cover.jpg`). */
				img: image(),
				img_alt: z.string().optional(),
				/** Position in the portfolio grid, lowest first. */
				order: z.number(),
				/** Featured projects also appear on the home page. */
				featured: z.boolean().default(false),
				tags: z.array(z.string()).default([]),
				/** Buttons on the project page, such as the Steam or itch.io page. */
				links: z.array(link).default([]),
				type: z.enum(Object.keys(PROJECT_TYPES) as [keyof typeof PROJECT_TYPES]),
				/** YouTube link (public or unlisted). Shown instead of the cover on the project page. */
				trailer: z.string().url().optional(),
				/**
				 * Set for age-restricted trailers, which YouTube won't play inside other sites: the page then
				 * shows the cover with a play button that opens the video on YouTube.
				 */
				trailer_restricted: z.boolean().default(false),
				/** Optional facts box on the project page. Every field is optional. */
				facts: z
					.object({
						role: z.string().optional(),
						/** The studio or client the work was done for. */
						client: z.string().optional(),
						engine: z.array(z.string()).optional(),
						platforms: z.array(z.string()).optional(),
						year: z.number().int().optional(),
						status: z.enum(PROJECT_STATUS).optional(),
						team: z.string().optional(),
					})
					.optional(),
			}),
	}),
	posts: defineCollection({
		loader: glob({
			base: './src/content/posts',
			pattern: '**/*.md',
			// Use only the file name, so `2025/2025-06-20-foo.md` is served at `/posts/2025-06-20-foo/`.
			generateId: ({ entry }) => entry.split('/').pop()!.replace(/\.md$/, ''),
		}),
		schema: z.object({
			title: z.string(),
			categories: z.array(z.string()).default([]),
			excerpt: z.string().optional(),
			/** Banner at the top of the post: an image with a dark overlay, or a flat color. */
			banner: z
				.object({
					image: z.string().optional(),
					color: z.string().optional(),
					/** Strength of the dark overlay on the image, from 0 to 1. */
					filter: z.number().min(0).max(1).default(0.5),
				})
				.optional(),
			/** Buttons shown in the banner. */
			actions: z.array(link).default([]),
		}),
	}),
};
