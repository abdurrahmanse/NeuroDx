import { Icon } from "@/shared/ui/icon";
import { FaArrowRight as ArrowRight, FaCheck as Check } from "react-icons/fa6";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Content } from "@/modules/content";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";
import { Reveal } from "@/shared/ui/motion/reveal";
import { Glow } from "@/shared/ui/sections/glow";

export function HomeHero({ content, aside }: { content: Content<"home">; aside: ReactNode }) {
  const { badge, title, highlight, intro, primaryCta, secondaryCta, assurances } = content;
  return (
    <header className="relative isolate overflow-hidden">
      <Glow />
      <Container className="grid items-center gap-14 py-20 lg:grid-cols-[1.15fr_1fr] lg:py-28">
        <Reveal className="space-y-7">
          <p className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1 text-sm font-medium surface-sm">
            <Icon name="flask" className="size-3.5 text-accent" />
            {badge}
          </p>
          <h1 className="text-5xl display sm:text-6xl lg:text-7xl">
            {title} <span className="gradient-text">{highlight}</span>
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">{intro}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href={primaryCta.href}>
                {primaryCta.label} <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={secondaryCta.href}>
                <Icon name="compass" /> {secondaryCta.label}
              </Link>
            </Button>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
            {assurances.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="flex size-6 items-center justify-center rounded-full bg-accent-soft">
                  <Check className="size-3 text-accent" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.15}>{aside}</Reveal>
      </Container>
    </header>
  );
}
