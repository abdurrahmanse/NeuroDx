export const homeContent = {
  badge: "Technology research team",
  title: "Research you can",
  highlight: "check, run and trust.",
  intro:
    "Research is our main work. We develop our own ideas and proposals, and we carry out research as a team for people and organisations who need it.",
  primaryCta: { href: "/contact", label: "Request research" },
  secondaryCta: { href: "/research", label: "Explore research areas" },
  assurances: ["Written scope first", "Reproducible code", "Limitations stated"],
} as const;

/** What the team does, why, and who it is for. */
export const purposeContent = [
  {
    icon: "research",
    title: "What we do",
    text: "We research technology. We turn ideas into proposals, run the studies and report what we find.",
    href: "/research",
    action: "Research areas",
  },
  {
    icon: "lightbulb",
    title: "Why we do it",
    text: "Decisions and products should rest on evidence that can be checked, not on guesses or one good-looking number.",
    href: "/process",
    action: "How we work",
  },
  {
    icon: "handshake",
    title: "What you can ask for",
    text: "A complete study or one part of it: design, literature review, data analysis, models or an independent check.",
    href: "/services",
    action: "Our services",
  },
] as const;

export const aboutHero = {
  icons: ["research", "lightbulb", "literature", "target"],
  lead: "We research so ideas can",
  words: ["be tested", "earn trust", "become papers", "solve problems"],
  text: "NeuroDx is a five-member technology research team. We work on our own ideas and take on research for people who have a question and need a team to answer it.",
} as const;

export const goals = [
  {
    when: "Now",
    icon: "file",
    title: "Turn proposals into studies",
    text: "Take our current ideas through literature, data and first experiments.",
  },
  {
    when: "Next",
    icon: "literature",
    title: "Publish work others can check",
    text: "Write our first papers and release code and notes where licences allow.",
  },
  {
    when: "Later",
    icon: "handshake",
    title: "Be a team people trust with research",
    text: "Take on more questions from researchers and organisations, and keep the same standard.",
  },
] as const;
