/** Wording every research proposal shares. */
export const studyContent = {
  stages: ["Idea", "Proposal", "Study", "Paper"],
  /** How data is kept apart. `share` sets the relative width of each block. */
  splits: [
    { name: "Train", hint: "learn", share: 5 },
    { name: "Tune", hint: "choose", share: 2 },
    { name: "Test", hint: "judge", share: 2 },
    { name: "Unseen", hint: "challenge", share: 2 },
  ],
};
