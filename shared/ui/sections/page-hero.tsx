import type { ReactNode } from "react";
import { Container } from "@/shared/ui/container";
import { Reveal } from "@/shared/ui/motion/reveal";
import { Icon } from "@/shared/ui/icon";
import { eyebrowIcon } from "./eyebrow-icons";
import { Glow } from "./glow";

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  aside?: ReactNode;
  /** Where the page sits, for detail pages. */
  trail?: ReactNode;
  /** What the page is for, along the foot of the heading. */
  guide?: ReactNode;
};

/** The single hero used by every inner page. */
export function PageHero({ eyebrow, title, description, actions, aside, trail, guide }: Props) {
  return (
    <header className="relative isolate overflow-hidden">
      <Glow />
      <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.2fr_1fr]">
        <Reveal className="space-y-5">
          {trail}
          <p className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1 text-sm font-medium surface-sm">
            <Icon name={eyebrowIcon(eyebrow)} className="size-3.5 text-accent" />
            {eyebrow}
          </p>
          <h1 className="text-4xl display sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="max-w-xl text-lg text-muted-foreground">{description}</p>
          {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
        </Reveal>
        {aside && <Reveal delay={0.15}>{aside}</Reveal>}
      </Container>
      {guide && <Container className="pb-10">{guide}</Container>}
    </header>
  );
}
