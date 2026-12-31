import type { Stage } from "./stage.schema";

export type Step = {
  id: string;
  title: string;
  text: string;
  points: readonly string[];
  outcome: string;
  href: string;
};

/** Stages in the shape the stepper shows. */
export const toSteps = (stages: readonly Stage[]): Step[] =>
  stages.map((stage) => ({
    id: stage.id,
    href: `/process/${stage.id}`,
    title: stage.title,
    text: stage.summary,
    points: stage.activities,
    outcome: stage.output,
  }));
