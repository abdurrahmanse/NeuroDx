/** What each main page is for, shown under its heading. */
export const pageGuides = {
  services: {
    find: "The kinds of research work we take on, and what you get from each.",
    use: "Choose a whole study or only the part you are missing.",
    next: { label: "See how we work", href: "/process" },
  },
  research: {
    find: "Fields we study, with the questions, methods and data each involves.",
    use: "Check whether your problem is close to something we can investigate.",
    next: { label: "Ask about your field", href: "/contact" },
  },
  process: {
    find: "How a question moves through our six stages, and what each one produces.",
    use: "Know what we will do, what we need from you and what you receive.",
    next: { label: "Pick a service", href: "/services" },
  },
  publications: {
    find: "Our current research proposals, and papers as they are published.",
    use: "See what we are working on and how we plan to test it.",
    next: { label: "Discuss a study", href: "/contact" },
  },
  team: {
    find: "The people who do the research, and what each one studies.",
    use: "Know who you would be working with.",
    next: { label: "Why we do this", href: "/about" },
  },
  notes: {
    find: "The checklists and methods we follow in our own studies.",
    use: "Judge how careful our work is, or reuse a checklist in yours.",
    next: { label: "Have your work checked", href: "/services/evaluation" },
  },
};

/** Who does what at each stage of a study, and the rule we hold to there. */
export const workSplit = [
  {
    stage: "question",
    you: "Tell us the question and what you will use the answer for.",
    we: "Turn it into a testable question with agreed success measures.",
    rule: "Scope, roles and ownership are written down before work starts.",
  },
  {
    stage: "literature",
    you: "Share the papers you already know and any limits on sources.",
    we: "Search, screen and compare what has been done.",
    rule: "The search is logged so that someone else can repeat it.",
  },
  {
    stage: "data",
    you: "Provide de-identified data and permission to use it.",
    we: "Check licences and consent, then explore bias and gaps.",
    rule: "Data is used only for the agreed purpose and deleted on request.",
  },
  {
    stage: "modelling",
    you: "Review progress at the agreed points.",
    we: "Build baselines first, then run tracked experiments.",
    rule: "Seeds and configurations are recorded for every run.",
  },
  {
    stage: "evaluation",
    you: "Tell us what level of performance would be useful to you.",
    we: "Test on held-out data and try to break our own result.",
    rule: "The team reviews the result before you see it as final.",
  },
  {
    stage: "publish",
    you: "Agree authorship and what may be released.",
    we: "Write the report or paper and hand over code and notes.",
    rule: "Limitations are stated plainly.",
  },
];
