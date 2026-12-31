import type { Content } from "@/modules/content";
import type { Stage } from "../domain/stage.schema";
import { WorkRow } from "./work-row";

type Props = { stages: readonly Stage[]; work: Content<"work"> };

/** A spine of stages: your part on one side, ours on the other. */
export function WorkSplit({ stages, work }: Props) {
  return (
    <ol className="relative space-y-10 overflow-x-clip before:absolute before:inset-y-0 before:left-7 before:w-1 before:rounded-full before:bg-accent/20 lg:before:left-1/2 lg:before:-ml-0.5">
      {work.map((entry) => {
        const stage = stages.find((item) => item.id === entry.stage);
        return stage ? <WorkRow key={entry.stage} {...entry} stage={stage} /> : null;
      })}
    </ol>
  );
}
