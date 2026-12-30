/** The research models shown across the site. Edit the wording here. */
export const readingFunnel = [
  { title: "Search", note: "Collect candidate papers from several databases." },
  { title: "Screen", note: "Titles and abstracts against written inclusion rules." },
  { title: "First pass", note: "Is it relevant, and is it sound enough to continue?" },
  { title: "Second pass", note: "Method, evidence and figures, with notes." },
  { title: "Third pass", note: "Rebuild the argument and question every assumption." },
] as const;

export const experimentLoop = [
  { title: "Hypothesis", note: "A claim that could turn out false." },
  { title: "Design", note: "Baselines, controls and metrics, fixed beforehand." },
  { title: "Run", note: "Tracked configuration and seeds." },
  { title: "Analyse", note: "Spread and failure cases, not only the best number." },
  { title: "Decide", note: "Keep, revise or drop the hypothesis." },
] as const;

export const reproducibilityStack = [
  { title: "Claim", note: "What the paper says." },
  { title: "Results", note: "Tables and figures generated from logs." },
  { title: "Code", note: "Versioned, with a way to run it." },
  { title: "Environment", note: "Locked dependencies and hardware notes." },
  { title: "Data", note: "Version, licence and splits." },
  { title: "Question", note: "The reason all of the above exists." },
] as const;
