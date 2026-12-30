import { z } from "zod";

export const areaSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  category: z.string(),
  image: z.string(),
  summary: z.string(),
  description: z.string(),
  questions: z.array(z.string()).readonly(),
  methods: z.array(z.string()).readonly(),
  data: z.array(z.string()).readonly(),
});

export type ResearchArea = z.infer<typeof areaSchema>;
