import { Reveal } from "@/shared/ui/motion/reveal";
import type { Step } from "../domain/types";

/** Narrowing bars: many papers go in, few are read closely. */
export function Funnel({ steps }: { steps: readonly Step[] }) {
  return (
    <ol className="space-y-2">
      {steps.map((step, index) => (
        <li key={step.title} className="grid items-center gap-2 md:grid-cols-[1fr_16rem] md:gap-8">
          <Reveal delay={index * 0.08}>
            <div
              className="mx-auto flex h-14 items-center justify-center rounded-xl bg-card surface-sm transition-transform hover:scale-[1.02]"
              style={{ width: `${100 - index * (60 / Math.max(1, steps.length - 1))}%` }}
            >
              <span className="text-xl display">{step.title}</span>
            </div>
          </Reveal>
          <p className="text-center text-sm text-muted-foreground md:text-left">{step.note}</p>
        </li>
      ))}
    </ol>
  );
}
