/** Ideas at proposal stage. Nothing here is a published result. */
/** Position in the stages of `content/study.ts`: 1 is "Proposal". */
const stage = 1;

export const proposals = [
  {
    id: "skin",
    stage,
    icon: "medical-ai",
    title: "Mitigating Shortcut Learning in Skin Cancer Diagnosis: A Neuro-Symbolic Approach",
    summary:
      "Can a model that reads skin images and patient details reach the right answer for the right reason?",
    tags: ["Medical imaging", "Neuro-symbolic AI"],
  },
  {
    id: "appendicitis",
    stage,
    icon: "medical-imaging",
    title: "Interpretable Machine Learning for Decision Support in Paediatric Appendicitis",
    summary:
      "How could AI support a clinician weighing a child's case, while staying open about its reasons?",
    tags: ["Paediatrics", "Decision support"],
  },
  {
    id: "osteoporosis",
    stage,
    icon: "target",
    title: "Opportunistic Osteoporosis Screening from Lumbar Spine Radiographs Using Deep Learning",
    summary:
      "Could ordinary lumbar spine X-rays and patient data help find people who should be checked earlier?",
    tags: ["Screening", "Neuro-symbolic AI"],
  },
] as const;

export type Result = { metric: string; value: number; baseline?: number };

type Study = {
  question: string;
  why: string;
  objectives: string[];
  method: { icon: string; title: string; text: string }[];
  data: { icon: string; title: string; text: string }[];
  metrics: { name: string; text: string }[];
  /** Real numbers only, in percent. The page draws them as soon as they exist. */
  results: Result[];
  risks: string[];
};

const literature = {
  icon: "literature",
  title: "Published research",
  text: "Peer-reviewed papers and preprints, found with a search we record so it can be repeated.",
};

export const studies: Record<(typeof proposals)[number]["id"], Study> = {
  skin: {
    question: "When a model diagnoses skin cancer correctly, is it for a medically sound reason?",
    why: "A model can score well by leaning on shortcuts in the pictures. That is hard to see from accuracy alone and matters when a clinician has to trust the answer.",
    objectives: [
      "Find out where a model relies on shortcuts",
      "Combine image evidence with patient details through explicit rules",
      "Check whether the stated reasons match the evidence",
    ],
    method: [
      { icon: "literature", title: "Review", text: "Map earlier work and choose fair baselines." },
      { icon: "data", title: "Prepare", text: "Check licences, clean and split by patient." },
      { icon: "vision", title: "Perceive", text: "A vision model reads clinical signs from the image." },
      {
        icon: "route",
        title: "Reason",
        text: "Written medical rules join those signs with patient details.",
      },
      { icon: "check", title: "Challenge", text: "Test for shortcuts, on unseen data and subgroups." },
    ],
    data: [
      {
        icon: "medical-imaging",
        title: "Skin lesion images",
        text: "De-identified images from datasets that permit research use.",
      },
      {
        icon: "file",
        title: "Patient details",
        text: "Non-identifying fields recorded alongside the images.",
      },
      literature,
    ],
    metrics: [
      { name: "Balanced accuracy", text: "Fair to rare and common classes alike." },
      { name: "Sensitivity", text: "How many cancers are caught." },
      { name: "Reason agreement", text: "Whether the cited signs are really present." },
      { name: "Unseen-data drop", text: "How much is lost on a different source." },
    ],
    results: [],
    risks: ["Labels for clinical signs may be limited", "Datasets may under-represent darker skin"],
  },
  appendicitis: {
    question: "Can AI support the judgement about a child with suspected appendicitis and show why?",
    why: "The decision carries risk both ways, and a suggestion without reasons is of little use to the person responsible.",
    objectives: [
      "Understand which information clinicians weigh",
      "Build a transparent model around that information",
      "Measure where it is wrong and for whom",
    ],
    method: [
      { icon: "literature", title: "Review", text: "Study existing scores and models." },
      { icon: "data", title: "Prepare", text: "Confirm permission, clean and examine missing values." },
      { icon: "compass", title: "Baseline", text: "Start from established clinical scores." },
      { icon: "route", title: "Model", text: "Add learned patterns while keeping reasons readable." },
      { icon: "check", title: "Challenge", text: "Test on held-out cases and analyse each error." },
    ],
    data: [
      {
        icon: "file",
        title: "Clinical records",
        text: "De-identified records, only with permission for research use.",
      },
      {
        icon: "medical-imaging",
        title: "Imaging findings",
        text: "Included where the source provides them.",
      },
      literature,
    ],
    metrics: [
      { name: "Sensitivity", text: "Missed cases are the costliest error." },
      { name: "Specificity", text: "Avoiding unnecessary intervention." },
      { name: "Calibration", text: "Whether stated risk matches what happens." },
      { name: "Gain over score", text: "Improvement on the clinical baseline." },
    ],
    results: [],
    risks: ["Small samples from a single centre", "Not a replacement for a clinician's decision"],
  },
  osteoporosis: {
    question: "Can a routine spine X-ray with patient data flag who should be checked for osteoporosis?",
    why: "The condition often goes unnoticed until a bone breaks, while ordinary X-rays are widely taken.",
    objectives: [
      "Test what an X-ray adds to patient data",
      "Keep known risk factors explicit in the model",
      "Report who the screening would miss",
    ],
    method: [
      { icon: "literature", title: "Review", text: "Collect earlier screening approaches." },
      { icon: "data", title: "Prepare", text: "Pair images with reference measurements where available." },
      { icon: "vision", title: "Perceive", text: "A vision model reads the lumbar spine image." },
      { icon: "route", title: "Reason", text: "Rules on known risk factors join the image evidence." },
      { icon: "check", title: "Challenge", text: "Test across age groups, sexes and image quality." },
    ],
    data: [
      {
        icon: "medical-imaging",
        title: "Lumbar spine X-rays",
        text: "De-identified images that may be used for research.",
      },
      { icon: "file", title: "Patient data", text: "Age, sex and other non-identifying risk factors." },
      literature,
    ],
    metrics: [
      { name: "Sensitivity", text: "People at risk who are flagged." },
      { name: "Specificity", text: "People correctly not flagged." },
      { name: "AUROC", text: "Ranking quality across thresholds." },
      { name: "Gain from image", text: "What the X-ray adds to patient data alone." },
    ],
    results: [],
    risks: ["Reference measurements may be scarce", "A screening aid, not a diagnosis"],
  },
};
