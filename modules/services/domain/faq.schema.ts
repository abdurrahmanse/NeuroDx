import { z } from "zod";

export const faqSchema = z.object({ icon: z.string(), q: z.string(), a: z.string() });

export type Faq = z.infer<typeof faqSchema>;
