import Link from "next/link";
import { ArrowPill } from "@/shared/ui/arrow-pill";
import { Icon } from "@/shared/ui/icon";
import { IconBadge } from "@/shared/ui/icon-badge";
import type { Step } from "../domain/to-steps";

/** Each stage slides up and settles on the ones before it, like filed pages. */
export function StageStack({ steps }: { steps: Step[] }) {
  return (
    <ol className="space-y-6">
      {steps.map((step, index) => (
        // Solid underneath the glassy card, so the ones below never show through.
        // Small screens have no room to pile them, so there they simply follow on.
        <li
          key={step.id}
          className="rounded-3xl bg-background md:sticky md:top-(--top)"
          style={{ "--top": `${5.5 + index * 3.5}rem` } as React.CSSProperties}
        >
          <article className="grid grid-cols-1 gap-6 rounded-3xl bg-card p-6 surface-lift sm:p-8 md:grid-cols-[auto_1fr_1fr] md:items-center">
            <IconBadge className="size-16 rounded-2xl">
              <Icon name={step.id} className="size-7" />
            </IconBadge>
            <div className="space-y-2">
              {/* Title first: it is what shows of a card once others cover it. */}
              <h3 className="text-2xl display">
                <span className="mr-3 text-accent">0{index + 1}</span>
                {step.title}
              </h3>
              <p className="text-muted-foreground">{step.text}</p>
              <Link href={step.href} className="group inline-block rounded-full">
                <ArrowPill>Open this stage</ArrowPill>
              </Link>
            </div>
            <ul className="flex flex-wrap gap-2">
              {[...step.points, `You get: ${step.outcome}`].map((point) => (
                <li key={point} className="rounded-full bg-muted px-4 py-2 text-sm">
                  {point}
                </li>
              ))}
            </ul>
          </article>
        </li>
      ))}
    </ol>
  );
}
