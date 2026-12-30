export const homeContent = {
  eyebrow: "An independent student research team",
  headline: "Research is a system.",
  headlineAccent: "We show ours.",
  intro:
    "Five computer science students working from question to publication, with every step written down so that it can be checked.",
  primaryCta: { href: "/process", label: "How we research" },
  secondaryCta: { href: "/publications", label: "Publications" },
  stats: [
    { value: 5, label: "Researchers" },
    { value: 6, label: "Research stages" },
    { value: 4, label: "Application areas" },
  ],
  closing: {
    title: "Have a question worth studying?",
    description: "We are glad to hear from collaborators, mentors and data owners.",
  },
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
      text: "Sensitive data needs permission, de-identification and a clear purpose before modelling starts.",
    },
    {
      title: "Reproducible by default",
      text: "Code, configuration and seeds are kept with every experiment.",
    },
  ],
  disclaimer: "Our work is academic research. It is not medical advice and is not a clinical product.",
} as const;
