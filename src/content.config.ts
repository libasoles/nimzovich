import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { chapterSchema } from './lib/content';

export const collections = {
  capitulos: defineCollection({
    loader: glob({ pattern: '*.mdx', base: './src/content/capitulos' }),
    schema: chapterSchema,
  }),
};
