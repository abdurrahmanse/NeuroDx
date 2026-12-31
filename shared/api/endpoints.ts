/** Every backend path, in one place. */
export const endpoints = {
  team: "team",
  research: "research",
  services: "services",
  stages: "stages",
  notes: "notes",
  publications: "publications",
  proposals: "proposals",
  faqs: "faqs",
  engagement: "engagement-steps",
  content: "content",
  contact: "contact",
} as const;

export type ResourceName = Exclude<keyof typeof endpoints, "contact" | "content">;
