import { Watermark } from "@/shared/ui/watermark";
import Link from "next/link";
import { ArrowPill } from "@/shared/ui/arrow-pill";
import { Icon } from "@/shared/ui/icon";
import { IconBadge } from "@/shared/ui/icon-badge";
import type { Step } from "../domain/to-steps";

export function JourneyCard({ step, number }: { step: Step; number: number }) {
  return (
    <article className="flex h-full flex-col gap-5 rounded-3xl bg-card p-7 surface-lift">
      <div className="flex items-center justify-between">
        <IconBadge className="size-16 rounded-2xl">
          <Icon name={step.id} className="size-7" />
        </IconBadge>
        <Watermark mark={`0${number}`} className="text-7xl display text-accent/20" />
      </div>
      <h3 className="text-2xl display">{step.title}</h3>
      <p className="text-muted-foreground">{step.text}</p>
      <ul className="space-y-2">
        {step.points.map((point) => (
          <li key={point} className="flex items-center gap-3 text-sm">
            <Icon name="check" className="size-3.5 shrink-0 text-accent" />
            {point}
          </li>
        ))}
      </ul>
      <p className="mt-auto flex items-center gap-3 rounded-2xl bg-accent-soft p-4 text-sm">
        <Icon name="file" className="size-4 shrink-0 text-accent" />
        You get: {step.outcome}
      </p>
      <Link href={step.href} className="group self-start rounded-full">
        <ArrowPill>Open this stage</ArrowPill>
      </Link>
    </article>
  );
}
