/** What someone can ask the team to do. */
export const services = [
  {
    id: "design",
    title: "Research design",
    summary: "Turn a broad idea into a question, a method and a plan that can be carried out.",
    deliverables: ["Research brief", "Method and metrics", "Work plan"],
    visual: "compass",
  },
  {
    id: "review",
    title: "Literature & systematic review",
    summary: "Find, screen and compare the existing evidence with a search you can repeat.",
    deliverables: ["Search strategy", "Screening log", "Comparison matrix"],
    visual: "papers",
  },
  {
    id: "data",
    title: "Data analysis & statistics",
    summary: "Clean, explore and test your data, and say plainly what it can and cannot support.",
    deliverables: ["Cleaned dataset", "Analysis notebook", "Findings report"],
    visual: "bars",
  },
  {
    id: "modelling",
    title: "Machine learning prototypes",
    summary: "Baselines first, then stronger models, evaluated on data they have not seen.",
    deliverables: ["Trained model", "Evaluation report", "Runnable code"],
    visual: "network",
  },
  {
    id: "evaluation",
    title: "Evaluation & reproducibility audit",
    summary: "A second pair of eyes on leakage, metrics, baselines and whether a result runs again.",
    deliverables: ["Audit checklist", "Issues ranked by severity", "Suggested fixes"],
    visual: "checks",
  },
  {
    id: "writing",
    title: "Research collaboration",
    summary: "Work with you as co-researchers, from the experiment to a manuscript with clear authorship.",
    deliverables: ["Shared plan", "Figures and tables", "Draft review"],
    visual: "cursor",
  },
] as const;

export const engagementSteps = [
  {
    title: "Tell us the problem",
    text: "Send a short description of your question, your data and your timeline.",
  },
  { title: "Scoping conversation", text: "We ask questions and say honestly whether we are a good fit." },
  {
    title: "Written proposal",
    text: "Scope, deliverables, data handling, authorship and timeline, agreed before work starts.",
  },
  {
    title: "Work in the open",
    text: "Regular updates and a shared log, so you can see decisions as they happen.",
  },
  { title: "Handover", text: "Code, notes, results and limitations, in a form you can run and check." },
] as const;

export const faqs = [
  {
    q: "Who can work with you?",
    a: "Researchers, students, lecturers, organisations and companies with a question that data or a literature review can help answer.",
  },
  {
    q: "What do we need to bring?",
    a: "A problem and, if you have it, data. If there is no data yet, we can help plan how to collect it.",
  },
  {
    q: "How is our data handled?",
    a: "Agreed in writing first. We ask for de-identified data, use it only for the agreed purpose and delete it on request.",
  },
  {
    q: "Who owns the results and authorship?",
    a: "We agree this before work starts. Authorship follows actual contribution.",
  },
  {
    q: "Do you write theses or assignments for students?",
    a: "No. We can review, advise and teach methods, but work submitted for assessment must be the student's own.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on the question and the data. You get an estimate with the proposal.",
  },
] as const;
