import { z } from 'zod';

const pageRange = z.tuple([z.number().int().positive(), z.number().int().positive()])
  .refine(([first, last]) => first <= last, 'El rango de páginas está invertido');

export const chapterSchema = z.object({
  title: z.string().min(1),
  part: z.string().min(1),
  order: z.number().int().nonnegative(),
  pdfPages: pageRange,
  printedPages: pageRange,
  status: z.enum(['extracto', 'completo']),
  examples: z.array(z.string()),
});
