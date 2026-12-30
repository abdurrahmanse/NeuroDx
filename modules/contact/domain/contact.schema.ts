import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.email("Please enter a valid email").max(120),
  organisation: z.string().trim().max(120).optional(),
  service: z.string().max(60).optional(),
  domain: z.string().max(60).optional(),
  message: z.string().trim().min(20, "Please write at least 20 characters").max(3000),
  /** Honeypot: people never see it, bots tend to fill it. */
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
