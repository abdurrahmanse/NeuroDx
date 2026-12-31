import { FaArrowRight as ArrowRight } from "react-icons/fa6";
import Link from "next/link";
import { contactLink } from "@/content/navigation";
import { closingContent } from "@/content/site";
import { Icon } from "@/shared/ui/icon";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";
import { Reveal } from "@/shared/ui/motion/reveal";
import { Glow } from "./glow";

/** The closing invitation. Pages end with it at most once. */
export function CtaBand() {
  return (
    <Container className="py-20">
      <Reveal>
        <div
          data-tone="blush"
          className="relative isolate flex flex-col items-start justify-between gap-8 overflow-hidden rounded-2xl bg-card p-8 surface-lift sm:p-12 md:flex-row md:items-center"
        >
          <Glow />
          <span className="flex size-16 shrink-0 -rotate-6 items-center justify-center rounded-2xl bg-accent-fill text-accent-foreground">
            <Icon name="lightbulb" className="size-7" />
          </span>
          <div className="max-w-xl flex-1 space-y-3">
            <h2 className="text-2xl display sm:text-3xl">{closingContent.title}</h2>
            <p className="text-muted-foreground">{closingContent.description}</p>
          </div>
          <Button asChild>
            <Link href={contactLink.href}>
              {closingContent.action} <ArrowRight />
            </Link>
          </Button>
        </div>
      </Reveal>
    </Container>
  );
}
