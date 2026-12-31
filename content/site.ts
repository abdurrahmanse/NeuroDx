import { teamLinks } from "./links";

export const siteConfig = {
  name: "NeuroDx",
  tagline: "A technology research team",
  description:
    "NeuroDx is a five-member team that researches technology, develops its own ideas and proposals, and carries out research for others.",
  disclaimer: "Our work is academic research. It is not medical, financial or legal advice.",
  locale: "en_US",
  /** Set these in `content/links.ts`. */
  links: teamLinks,
} as const;

export const closingContent = {
  title: "Have an idea that needs research?",
  description: "Send us the question, idea or proposal. We will say honestly whether we can take it on.",
  action: "Start a conversation",
} as const;
