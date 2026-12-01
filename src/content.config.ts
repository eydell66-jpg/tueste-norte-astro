import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
    loader: glob({
        pattern: '**/*.{md,mdx}',
        base: './src/content/blog'
    }),
    schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    pubDate: z.coerce.date(),
    author: z.string().default('Tueste Norte'),
    draft: z.boolean().default(false),
}),
});

const avisos = defineCollection({
    loader: glob({
        pattern: '**/*.md',
        base: './src/content/avisos'
    }),
    schema: z.object({
        titulo: z.string(),
        fecha: z.coerce.date(),
        importante: z.boolean().default(false),
    }),
});

export const collections = { blog, avisos };

