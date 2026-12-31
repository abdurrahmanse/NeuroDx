export const pages = {
  research: {
    eyebrow: "Research",
    title: "Technology research across many fields",
    description: "Choose a field to see the questions we would ask, the methods and the data involved.",
    facts: [
      { icon: "map", label: "Research areas", value: "{areas}" },
      { icon: "layers", label: "Categories", value: "{categories}" },
      { icon: "flask", label: "Methods listed", value: "{methods}" },
    ],
  },
  services: {
    eyebrow: "Services",
    title: "Research done by our team",
    description:
      "Hand us a whole study or one part of it. Scope, roles and ownership are agreed in writing first.",
    facts: [
      { icon: "handshake", label: "Ways to work together", value: "{services}" },
      { icon: "file", label: "Before work starts", value: "Written scope" },
      { icon: "code", label: "At handover", value: "Code and report" },
    ],
  },
  process: {
    eyebrow: "Process",
    title: "How a question becomes a result",
    description: "Six stages, each with a concrete output, and the models we use to keep the work honest.",
    facts: [
      { icon: "layers", label: "Stages", value: "{stages}" },
      { icon: "question", label: "Starts with", value: "A question" },
      { icon: "publish", label: "Ends with", value: "Paper and code" },
    ],
  },
  publications: {
    eyebrow: "Publications",
    title: "Proposals and papers",
    description: "The ideas we are preparing now, and our papers as they are published.",
    facts: [
      { icon: "lightbulb", label: "Research proposals", value: "{proposals}" },
      { icon: "literature", label: "Listed publications", value: "{publications}" },
      { icon: "export", label: "Export format", value: "BibTeX" },
    ],
    // Shown until the first paper is listed, so the page does not lead with a zero.
    emptyFacts: [
      { icon: "lightbulb", label: "Research proposals", value: "{proposals}" },
      { icon: "route", label: "Current stage", value: "Proposal" },
    ],
  },
  team: {
    eyebrow: "Team",
    title: "The people behind the work",
    description:
      "Five people with a computer science background who research technology together, for our own ideas and for others.",
    facts: [
      { icon: "users", label: "Researchers", value: "{members}" },
      { icon: "lead", label: "Team lead", value: "{lead}" },
      { icon: "computer", label: "Background", value: "Computer science" },
    ],
  },
  notes: {
    eyebrow: "Notes",
    title: "Working notes",
    description: "Methods and checklists we use in our own work.",
  },
  about: {
    eyebrow: "About",
    title: "A research team that shows its work",
    description: "Why NeuroDx exists and what we hold ourselves to.",
  },
  privacy: {
    eyebrow: "Privacy",
    title: "Your information",
    description: "What this website does with your information.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Tell us your question",
    description: "Three short steps. No commitment until we have agreed a written scope.",
  },
} as const;
