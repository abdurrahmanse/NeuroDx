import { z } from "zod";

export const noteSchema = z.object({
  slug: z.string(),
  title: z.string(),
  summary: z.string(),
  date: z.coerce.date().transform((d) => d.toISOString().slice(0, 10)),
  tags: z.array(z.string()).default([]),
  readingTime: z.string(),
});

export type Note = z.infer<typeof noteSchema>;
