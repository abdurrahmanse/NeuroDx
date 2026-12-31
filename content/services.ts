/** What someone can ask the team to do. */
export const services = [
  {
    id: "project",
    overview:
      "Bring a question, an idea or a proposal. Our team plans the study, reviews the literature, works with the data, builds and tests what is needed and reports the results.",
    goodFor: [
      "An organisation or company with a question to investigate",
      "A researcher or lab that needs a team to carry out a study",
      "An idea that has to become a proposal and then results",
    ],
    bring: [
      "The question or idea, in your own words",
      "What you will use the results for",
      "Your deadline, budget range and any data you hold",
    ],
    image: "research",
    stages: ["question", "literature", "data", "modelling", "evaluation", "publish"],
    title: "Complete research project",
    summary: "The whole study done by our team, from the first question to a written report.",
    deliverables: ["Research proposal", "Code and results", "Final report"],
    visual: "compass",
  },
  {
    id: "design",
    overview:
      "You have an idea but not yet a study. We turn it into a question that can be answered, choose how to measure it and write down the plan before any work starts.",
    goodFor: [
      "A topic that is still too broad",
      "A thesis or grant idea that needs a method",
      "A team unsure what to measure",
    ],
    bring: [
      "A short description of the problem",
      "What you hope to decide or learn",
      "Any data or papers you already have",
    ],
    image: "research",
    stages: ["question", "literature"],
    title: "Research design",
    summary: "Turn a broad idea into a question, a method and a plan that can be carried out.",
    deliverables: ["Research brief", "Method and metrics", "Work plan"],
    visual: "compass",
  },
  {
    id: "review",
    overview:
      "We search for the existing work in a way another person could repeat, screen it against written rules and set the studies side by side so the gaps are visible.",
    goodFor: [
      "Starting research in an unfamiliar field",
      "A related-work section that needs structure",
      "Checking whether an idea has been done",
    ],
    bring: ["Your research question", "Papers you already know", "Limits on years, languages or sources"],
    image: "education",
    stages: ["question", "literature"],
    title: "Literature & systematic review",
    summary: "Find, screen and compare the existing evidence with a search you can repeat.",
    deliverables: ["Search strategy", "Screening log", "Comparison matrix"],
    visual: "papers",
  },
  {
    id: "data",
    overview:
      "We check what the data is, clean it with every step recorded, explore it and test what you need tested. The report says what the data cannot support too.",
    goodFor: [
      "Survey or experiment results to analyse",
      "Records that are messy or incomplete",
      "A claim that needs a statistical check",
    ],
    bring: [
      "The dataset and what each column means",
      "How and when it was collected",
      "Permission to use it",
    ],
    image: "finance",
    stages: ["data", "evaluation"],
    title: "Data analysis & statistics",
    summary: "Clean, explore and test your data, and say plainly what it can and cannot support.",
    deliverables: ["Cleaned dataset", "Analysis notebook", "Findings report"],
    visual: "bars",
  },
  {
    id: "modelling",
    overview:
      "We build the simplest model that could work, then stronger ones, and compare them on data kept aside. You get the code and an honest account of where it fails.",
    goodFor: [
      "Testing whether machine learning fits a problem",
      "A proof of concept before a larger project",
      "Replacing a manual judgement with a measured one",
    ],
    bring: [
      "Example data with the outcome you want predicted",
      "What a useful level of performance means",
      "Where the model would be used",
    ],
    image: "vision",
    stages: ["data", "modelling", "evaluation"],
    title: "Machine learning prototypes",
    summary: "Baselines first, then stronger models, evaluated on data they have not seen.",
    deliverables: ["Trained model", "Evaluation report", "Runnable code"],
    visual: "network",
  },
  {
    id: "evaluation",
    overview:
      "We read your code and results looking for the usual ways a good score misleads, try to run it again and rank what we find by how much it matters.",
    goodFor: [
      "A result that looks too good",
      "A paper or thesis close to submission",
      "A model about to be used by others",
    ],
    bring: ["Code and how to run it", "The data splits and metrics", "The claims you intend to make"],
    image: "security",
    stages: ["modelling", "evaluation"],
    title: "Evaluation & reproducibility audit",
    summary: "A second pair of eyes on leakage, metrics, baselines and whether a result runs again.",
    deliverables: ["Audit checklist", "Issues ranked by severity", "Suggested fixes"],
    visual: "checks",
  },
  {
    id: "writing",
    overview:
      "We join the project as co-researchers, plan the work with you, run our part and help carry it to a manuscript. Roles and authorship are agreed first.",
    goodFor: [
      "A study that needs more hands and skills",
      "Data or domain knowledge without a computing team",
      "A draft that needs experiments and review",
    ],
    bring: [
      "The research plan or current draft",
      "Who is involved and their roles",
      "Your target venue and timeline, if any",
    ],
    image: "policy",
    stages: ["evaluation", "publish"],
    title: "Research collaboration",
    summary: "Work with you as co-researchers, from the experiment to a manuscript with clear authorship.",
    deliverables: ["Shared plan", "Figures and tables", "Draft review"],
    visual: "cursor",
  },
] as const;

/** What happens between the first message and the handover. */
export const engagementSteps = [
  {
    icon: "message",
    title: "You tell us",
    text: "Send the question, idea or proposal and what you need from it.",
  },
  {
    icon: "file",
    title: "We propose",
    text: "A written scope: method, deliverables, time, cost, roles and ownership.",
  },
  {
    icon: "research",
    title: "We research",
    text: "The team does the work and shares progress at agreed points.",
  },
  { icon: "gift", title: "We hand over", text: "Report, code and data notes, with the limits stated." },
] as const;

export const faqs = [
  {
    icon: "users",
    q: "Who can work with you?",
    a: "Researchers, students, lecturers, organisations and companies with a question that data or a literature review can help answer.",
  },
  {
    icon: "file",
    q: "What do we need to bring?",
    a: "A problem and, if you have it, data. If there is no data yet, we can help plan how to collect it.",
  },
  {
    icon: "lock",
    q: "How is our data handled?",
    a: "Agreed in writing first. We ask for de-identified data, use it only for the agreed purpose and delete it on request.",
  },
  {
    icon: "handshake",
    q: "Who owns the results and authorship?",
    a: "We agree this before work starts. Authorship follows actual contribution.",
  },
  {
    icon: "education",
    q: "Do you write theses or assignments for students?",
    a: "No. We can review, advise and teach methods, but work submitted for assessment must be the student's own.",
  },
  {
    icon: "clock",
    q: "How long does a project take?",
    a: "It depends on the question and the data. You get an estimate with the proposal.",
  },
] as const;
