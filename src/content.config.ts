import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: z
		.object({
			title: z.string().min(1),
			decision: z.string().min(1), // the post's one idea
			description: z.string(), // short summary for previews and the RSS feed
			record: z.number().int().min(0).max(9999), // 7 shows as BWK-0007; the prefix is in src/consts.ts
			pubDate: z.coerce.date(), // first published
			updatedDate: z.coerce.date().optional(), // last real update
			tags: z.array(z.string()), // the first tag shows as the post's topic
			keyFigure: z // the number beside the newest post on the home page
				.object({
					value: z.string().min(1), // such as "45%"
					meaning: z.string().min(1), // what it means, in one line
					source: z.string().min(1), // who measured it, and when
				})
				.strict()
				.optional(),
			live: z.boolean().default(true), // false means "keep as written"
		})
		.strict(),
});

export const collections = { blog };
