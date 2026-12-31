import { z } from "zod";

/** The shape of every editable page document. A backend must return the same. */
const link = z.object({ href: z.string(), label: z.string() });
const card = z.object({ icon: z.string(), title: z.string(), text: z.string() });
const step = z.object({ title: z.string(), note: z.string() });
const fact = z.object({ icon: z.string(), label: z.string(), value: z.string() });
const page = z.object({
  eyebrow: z.string(),
  title: z.string(),
  description: z.string(),
  facts: z.array(fact).default([]),
  emptyFacts: z.array(fact).optional(),
});

const guide = z.object({ find: z.string(), use: z.string(), next: link });

export const contentSchemas = {
  guides: z.object({
    services: guide,
    research: guide,
    process: guide,
    publications: guide,
    team: guide,
    notes: guide,
  }),
  work: z.array(z.object({ stage: z.string(), you: z.string(), we: z.string(), rule: z.string() })),
  pages: z.object({
    about: page,
    contact: page,
    notes: page,
    privacy: page,
    process: page,
    publications: page,
    research: page,
    services: page,
    team: page,
  }),
  home: z.object({
    badge: z.string(),
    title: z.string(),
    highlight: z.string(),
    intro: z.string(),
    primaryCta: link,
    secondaryCta: link,
    assurances: z.array(z.string()),
  }),
  about: z.object({
    hero: z.object({
      lead: z.string(),
      words: z.array(z.string()).min(1),
      text: z.string(),
      icons: z.array(z.string()),
    }),
    purpose: z.array(card.extend({ href: z.string(), action: z.string() })),
    goals: z.array(card.extend({ when: z.string() })),
  }),
  contact: z.object({ tips: z.array(card) }),
  privacy: z.object({ items: z.array(card) }),
  systems: z.object({
    readingFunnel: z.array(step),
    experimentLoop: z.array(step),
    reproducibilityStack: z.array(step),
  }),
  study: z.object({
    stages: z.array(z.string()),
    splits: z.array(z.object({ name: z.string(), hint: z.string(), share: z.number() })),
  }),
};

export type ContentKey = keyof typeof contentSchemas;
export type Content<K extends ContentKey> = z.infer<(typeof contentSchemas)[K]>;
export type PageKey = keyof Content<"pages">;
