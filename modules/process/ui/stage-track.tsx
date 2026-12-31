"use client";

import Link from "next/link";
import { Icon } from "@/shared/ui/icon";
import { StepDot } from "@/shared/ui/step-dot";
import { StepRail } from "@/shared/ui/step-rail";
import type { Stage } from "../domain/stage.schema";

/** The whole process, showing how far along this stage is. */
export function StageTrack({ stages, index }: { stages: readonly Stage[]; index: number }) {
  return (
    <StepRail count={stages.length} active={index} label="Research stages">
      {(position) => {
        const stage = stages[position];
        if (!stage) return null;
        return (
          <Link
            href={`/process/${stage.id}`}
            aria-current={position === index ? "step" : undefined}
            className="block rounded-2xl"
          >
            <StepDot done={position <= index} current={position === index} label={stage.title}>
              <Icon name={stage.id} className="size-5" />
            </StepDot>
          </Link>
        );
      }}
    </StepRail>
  );
}
