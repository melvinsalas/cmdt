import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const archive = defineCollection({
	loader: glob({
		base: './src/content/archive',
		pattern: '**/*.{md,mdx}',
	}),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		type: z.enum(['concurso', 'licitacion', 'plan']),
		description: z.string().optional(),
		files: z.array(z.string()).optional(),
	}),
});

// A resource is either published (file path or YouTube id), "pending", or omitted when there is none.
const sessionResource = z.union([z.literal('pending'), z.string().min(1)]).optional();

const sessions = defineCollection({
	loader: glob({
		base: './src/content/sessions',
		pattern: '**/*.md',
	}),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		type: z.enum(['ordinary', 'extraordinary']),
		agenda: sessionResource,
		minutes: sessionResource,
		video: sessionResource,
	}),
});

export const collections = { archive, sessions };
