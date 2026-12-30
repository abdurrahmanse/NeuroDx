export const homeContent = {
  badge: "Data science and AI research team",
  title: "Research you can",
  highlight: "check, run and trust.",
  intro:
    "We help turn a real-world question into evidence: literature, data, models and a report that says what was found and what was not.",
  primaryCta: { href: "/contact", label: "Start a project" },
  secondaryCta: { href: "/research", label: "Explore research areas" },
  assurances: ["Written scope first", "Reproducible code", "Limitations stated"],
} as const;

export const aboutContent = {
  mission:
    "We want to do research that is honest about what it knows. Our aim is work that another student could reproduce from what we publish.",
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
