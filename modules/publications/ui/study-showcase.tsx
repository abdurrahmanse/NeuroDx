"use client";

import type { Proposal } from "../domain/proposal.schema";
import { useRotation } from "@/shared/ui/sliders/use-rotation";
import { ShowcaseArt } from "./showcase-art";
import { ShowcaseDetails } from "./showcase-details";
import { ShowcaseSelector } from "./showcase-selector";

/** One study on a large stage at a time: picture, question and the shape of its model. */
export function StudyShowcase({ proposals, stages }: { proposals: Proposal[]; stages: string[] }) {
  const { ref, active, setActive, playing, hold, delay } = useRotation(proposals.length, 7000);
  const study = proposals[active];
  if (!study) return null;

  return (
    <div ref={ref} {...hold} className="space-y-4">
      <article className="grid overflow-hidden rounded-[2rem] bg-card surface-lift lg:grid-cols-[1fr_1.15fr]">
        <ShowcaseArt study={study} number={active + 1} />
        <ShowcaseDetails study={study} stages={stages} />
      </article>
      <ShowcaseSelector
        proposals={proposals}
        active={active}
        playing={playing}
        delay={delay}
        onSelect={setActive}
      />
    </div>
  );
}
