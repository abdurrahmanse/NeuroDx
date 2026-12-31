import type { proposals } from "./proposals";

type Paper = { authors: string; year: number; title: string; venue: string; doi: string; gives: string };

type Visual = {
  image: "bioinformatics" | "healthcare" | "imaging";
  inputs: { icon: string; title: string }[];
  engine: string;
  signals: string[];
  reasoner: string;
  output: string;
  /** The comparisons the results chart will hold. */
  comparisons: string[];
  /** Related work to build on. Each DOI was looked up before it was listed. */
  papers: Paper[];
};

export const studyVisuals: Record<(typeof proposals)[number]["id"], Visual> = {
  skin: {
    image: "bioinformatics",
    inputs: [
      { icon: "medical-imaging", title: "Skin lesion image" },
      { icon: "file", title: "Patient details" },
    ],
    engine: "Vision model",
    signals: ["Asymmetry", "Border", "Colour", "Structures"],
    reasoner: "Written medical rules",
    output: "Diagnosis with its reasons",
    comparisons: ["Image only", "Image and data", "With rules", "Unseen source"],
    papers: [
      {
        authors: "Esteva et al.",
        year: 2017,
        title: "Dermatologist-level classification of skin cancer with deep neural networks",
        venue: "Nature",
        doi: "10.1038/nature21056",
        gives: "Deep networks can classify skin cancer from images.",
      },
      {
        authors: "Tschandl et al.",
        year: 2018,
        title: "The HAM10000 dataset",
        venue: "Scientific Data",
        doi: "10.1038/sdata.2018.161",
        gives: "A public collection of dermatoscopic images.",
      },
      {
        authors: "Geirhos et al.",
        year: 2020,
        title: "Shortcut learning in deep neural networks",
        venue: "Nature Machine Intelligence",
        doi: "10.1038/s42256-020-00257-z",
        gives: "Why a good score can hide the wrong cue.",
      },
      {
        authors: "Marconato et al.",
        year: 2023,
        title: "Not all neuro-symbolic concepts are created equal",
        venue: "NeurIPS 36",
        doi: "10.52202/075280-3170",
        gives: "Rules alone do not stop reasoning shortcuts.",
      },
    ],
  },
  appendicitis: {
    image: "healthcare",
    inputs: [
      { icon: "file", title: "Clinical records" },
      { icon: "medical-imaging", title: "Imaging findings" },
    ],
    engine: "Learned model",
    signals: ["Symptoms", "Examination", "Lab values", "Ultrasound"],
    reasoner: "Clinical scores and rules",
    output: "Suggestion with its reasons",
    comparisons: ["Clinical score", "Learned model", "Combined", "Held-out cases"],
    papers: [
      {
        authors: "Alvarado",
        year: 1986,
        title: "A practical score for the early diagnosis of acute appendicitis",
        venue: "Annals of Emergency Medicine",
        doi: "10.1016/s0196-0644(86)80993-3",
        gives: "The classic clinical score, a fair baseline.",
      },
      {
        authors: "Tchoumi et al.",
        year: 2023,
        title: "Modified Alvarado and Samuel scores in the paediatric emergency department",
        venue: "Int. J. Pediatrics and Adolescent Medicine",
        doi: "10.4103/ijpam.ijpam_6_24",
        gives: "How such scores are studied in children.",
      },
      {
        authors: "Marcinkevics et al.",
        year: 2024,
        title: "Interpretable and intervenable ultrasonography-based models for pediatric appendicitis",
        venue: "Medical Image Analysis",
        doi: "10.1016/j.media.2023.103042",
        gives: "Models whose reasons a clinician can inspect and correct.",
      },
    ],
  },
  osteoporosis: {
    image: "imaging",
    inputs: [
      { icon: "medical-imaging", title: "Lumbar spine X-ray" },
      { icon: "file", title: "Patient data" },
    ],
    engine: "Vision model",
    signals: ["Bone texture", "Vertebra shape", "Age and sex", "Risk factors"],
    reasoner: "Known risk rules",
    output: "Screening flag with its reasons",
    comparisons: ["Data only", "Image only", "Combined", "With rules"],
    papers: [
      {
        authors: "Koh et al.",
        year: 2001,
        title: "A simple tool to identify Asian women at increased risk of osteoporosis",
        venue: "Osteoporosis International",
        doi: "10.1007/s001980170070",
        gives: "A simple patient-data baseline.",
      },
      {
        authors: "Kittipongphat et al.",
        year: 2023,
        title: "Osteoporosis screening from lumbar spine radiographs using deep learning, compared with BMD",
        venue: "Brain and Spine",
        doi: "10.1016/j.bas.2023.102400",
        gives: "Deep learning tested on spine radiographs.",
      },
      {
        authors: "Uddin et al.",
        year: 2025,
        title: "Deep learning-based osteoporosis screening from lumbar spine X-ray images, compared with DXA",
        venue: "Data Modeling",
        doi: "10.25163/data.6110745",
        gives: "A convolutional approach against the reference scan.",
      },
    ],
  },
};
