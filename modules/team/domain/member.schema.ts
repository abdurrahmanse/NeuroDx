import { z } from "zod";

const optionalUrl = z.union([z.url(), z.literal("")]);

export const memberSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  role: z.string().min(1),
  isLead: z.boolean(),
  photo: z.string().startsWith("/"),
  headline: z.string(),
  bio: z.string(),
  background: z.array(
    z.object({
      kind: z.enum(["education", "venture", "research"]),
      title: z.string(),
      place: z.string(),
      note: z.string(),
    }),
  ),
  interests: z.array(z.string()),
  location: z.string(),
  links: z.object({
    scholar: optionalUrl,
    orcid: optionalUrl,
    researchgate: optionalUrl,
    github: optionalUrl,
    linkedin: optionalUrl,
    website: optionalUrl,
  }),
});

export type Member = z.infer<typeof memberSchema>;
