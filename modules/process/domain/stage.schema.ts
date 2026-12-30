import { z } from "zod";

export const stageSchema = z.object({
  id: z.string(),
  title: z.string(),
  keywords: z.array(z.string()).readonly(),
  summary: z.string(),
  activities: z.array(z.string()).readonly(),
  output: z.string(),
});

export type Stage = z.infer<typeof stageSchema>;
