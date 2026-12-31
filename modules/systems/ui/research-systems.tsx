import type { Content } from "@/modules/content";
import type { GraphMember } from "../domain/build-graph";
import type { Branch } from "../domain/types";
import { Funnel } from "./funnel";
import { Loop } from "./loop";
import { ResearchGraph } from "./research-graph";
import { Stack } from "./stack";
import { SystemTabs } from "./system-tabs";

type Props = { teamName: string; branches: Branch[]; members: GraphMember[]; models: Content<"systems"> };

/** The connected models of how the team researches. */
export function ResearchSystems({ models, ...graph }: Props) {
  const { readingFunnel, experimentLoop, reproducibilityStack } = models;
  return (
    <SystemTabs
      views={[
        { id: "map", label: "Research map", content: <ResearchGraph {...graph} /> },
        { id: "filter", label: "Reading funnel", content: <Funnel steps={readingFunnel} /> },
        { id: "repeat", label: "Experiment loop", content: <Loop steps={experimentLoop} /> },
        { id: "layers", label: "Reproducibility stack", content: <Stack layers={reproducibilityStack} /> },
      ]}
    />
  );
}
