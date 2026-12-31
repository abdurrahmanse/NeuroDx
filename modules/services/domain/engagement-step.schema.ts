import { z } from "zod";

export const engagementStepSchema = z.object({ icon: z.string(), title: z.string(), text: z.string() });

export type EngagementStep = z.infer<typeof engagementStepSchema>;
