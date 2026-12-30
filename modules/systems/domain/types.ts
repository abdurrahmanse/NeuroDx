export type Step = { title: string; note: string };

/** A trunk of the research map with its leaves. */
export type Branch = { id: string; title: string; leaves: readonly string[]; href?: string };

export type CycleStage = { id: string; title: string; summary: string; output: string };
