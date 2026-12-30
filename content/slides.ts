export const heroSlides = [
  {
    image: "hero1",
    kicker: "A research team for data science and AI",
    title: "Questions from the real world, answered with evidence.",
    href: "/research",
    cta: "Explore 16 domains",
  },
  {
    image: "hero2",
    kicker: "Method before model",
    title: "Every result should survive a second look.",
    href: "/process",
    cta: "See our process",
  },
  {
    image: "hero3",
    kicker: "Work with us",
    title: "Bring a problem. We help you research it.",
    href: "/services",
    cta: "What we offer",
  },
] as const;

/** Tools and methods shown in the orbit, inner ring first. */
export const methodRings = [
  ["Statistics", "Causality", "Sampling", "Visualisation"],
  ["Regression", "Ensembles", "Clustering", "Forecasting", "Anomaly detection", "Recommenders"],
  [
    "CNNs",
    "Transformers",
    "Graph networks",
    "Self-supervision",
    "Retrieval",
    "Fine-tuning",
    "Explainability",
    "Calibration",
  ],
] as const;
