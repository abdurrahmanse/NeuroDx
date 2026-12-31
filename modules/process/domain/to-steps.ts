import type { Stage } from "./stage.schema";

/** Stages in the shape the stepper shows. */
export const toSteps = (stages: Stage[]) =>
  stages.map((stage) => ({
    id: stage.id,
    href: `/process/${stage.id}`,
    title: stage.title,
    text: stage.summary,
    points: stage.activities,
    outcome: stage.output,
  }));
