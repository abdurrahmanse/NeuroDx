import { z } from "zod";

export const serviceSchema = z.object({
  id: z.string(),
  image: z.string(),
  stages: z.string().array(),
  title: z.string(),
  overview: z.string(),
  goodFor: z.string().array(),
  bring: z.string().array(),
  summary: z.string(),
  deliverables: z.array(z.string()).readonly(),
  visual: z.enum(["compass", "papers", "bars", "network", "checks", "cursor"]),
});

export type Service = z.infer<typeof serviceSchema>;
