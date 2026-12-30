import { z } from "zod";

export const publicationSchema = z.object({
  id: z.string(),
  title: z.string(),
  authors: z.array(z.string()),
  venue: z.string(),
  year: z.number().int().nullable(),
  doi: z.string().nullable(),
  url: z.url().nullable(),
  topics: z.array(z.string()),
  bibtex: z.string(),
});

export type Publication = z.infer<typeof publicationSchema>;
