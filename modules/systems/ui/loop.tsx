import { RotateCcw } from "lucide-react";
import { Reveal } from "@/shared/ui/motion/reveal";
import type { Step } from "../domain/types";

/** Connected steps with a return path, for work that repeats until it holds. */
export function Loop({ steps }: { steps: readonly Step[] }) {
  return (
    <div>
      <ol className="grid gap-8 md:grid-cols-5 md:gap-4">
        {steps.map((step, index) => (
          <li key={step.title} className="relative">
            <Reveal delay={index * 0.1}>
              <span aria-hidden className="absolute top-1.5 left-4 hidden h-px w-full bg-border md:block" />
              <span aria-hidden className="relative block size-3 rounded-full bg-accent" />
              <p className="mt-4 display text-2xl">{step.title}</p>
              <p className="mt-2 text-sm text-muted-foreground">{step.note}</p>
            </Reveal>
          </li>
        ))}
      </ol>
      <p className="mt-10 flex items-center justify-center gap-3 rounded-b-3xl border border-t-0 py-4 label text-muted-foreground">
        <RotateCcw className="size-4" /> Back to the hypothesis until the evidence holds
      </p>
    </div>
  );
}
