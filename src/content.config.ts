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
			record: z.string().regex(/^OSI-\d{4}$/), // record number such as OSI-0001
			pubDate: z.coerce.date(), // first published
			updatedDate: z.coerce.date().optional(), // last real update
			tags: z.array(z.string()),
			live: z.boolean().default(true), // false means "keep as written"
		})
		.strict(),
});

export const collections = { blog };
