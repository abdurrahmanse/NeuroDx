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

export const aboutContent = {
  story:
    "NeuroDx is five computer science students and graduates working from Bangladesh, Poland and Germany. We research technology together: we develop our own ideas into proposals, study them, and take on research for others.",
  mission:
    "We research technology as a team, on our own ideas and on questions people bring to us. We want the work to be honest about what it knows and possible for others to reproduce.",
  principles: [
    { title: "Question first", text: "We pick the method after we understand the problem and the data." },
    {
      title: "Honest evaluation",
      text: "We report baselines, variance and failure cases next to headline numbers.",
    },
    {
      title: "Data with care",
      text: "Sensitive data needs permission, de-identification and a clear purpose.",
    },
    {
      title: "Reproducible by default",
      text: "Code, configuration and seeds are kept with every experiment.",
    },
  ],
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
