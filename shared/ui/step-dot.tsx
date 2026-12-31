import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

/** The round stop on a `StepRail`, with its label underneath. */
export function StepDot({ done, current, label, children }: DotProps) {
  return (
    <span className="group flex flex-col items-center gap-2 text-center text-xs sm:px-1">
      <span
        className={cn(
          "flex size-10 items-center justify-center rounded-full bg-card surface-sm transition group-hover:-translate-y-1 sm:size-13",
          done && "bg-accent-fill text-accent-foreground",
          current && "ring-4 ring-accent/25",
        )}
      >
        {children}
      </span>
      <span className={cn("max-sm:sr-only", !current && "text-muted-foreground")}>{label}</span>
    </span>
  );
}

type DotProps = { done: boolean; current: boolean; label: string; children: ReactNode };
