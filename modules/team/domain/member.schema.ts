import { z } from "zod";

const optionalUrl = z.union([z.url(), z.literal("")]);

export const memberSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  role: z.string().min(1),
  isLead: z.boolean(),
  photo: z.string().startsWith("/"),
  bio: z.string(),
  interests: z.array(z.string()),
  links: z.object({ github: optionalUrl, scholar: optionalUrl, linkedin: optionalUrl }),
});

export type Member = z.infer<typeof memberSchema>;
