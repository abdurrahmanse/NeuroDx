import { experimentLoop, readingFunnel, reproducibilityStack } from "@/content/systems";
import type { GraphMember } from "../domain/build-graph";
import type { Branch } from "../domain/types";
import { Funnel } from "./funnel";
import { Loop } from "./loop";
import { ResearchGraph } from "./research-graph";
import { Stack } from "./stack";
import { SystemTabs } from "./system-tabs";

type Props = { teamName: string; branches: Branch[]; members: GraphMember[] };

/** The connected models of how the team researches. */
export function ResearchSystems(props: Props) {
  return (
    <SystemTabs
      views={[
        { id: "map", label: "Research map", content: <ResearchGraph {...props} /> },
        { id: "reading", label: "Reading funnel", content: <Funnel steps={readingFunnel} /> },
        { id: "experiment", label: "Experiment loop", content: <Loop steps={experimentLoop} /> },
        { id: "reproduce", label: "Reproducibility stack", content: <Stack layers={reproducibilityStack} /> },
      ]}
    />
  );
}
