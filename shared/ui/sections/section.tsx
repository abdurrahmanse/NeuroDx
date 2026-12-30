import type { ReactNode } from "react";
import { Container } from "@/shared/ui/container";
import { Reveal } from "@/shared/ui/motion/reveal";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  tone?: "plain" | "blush" | "sand";
  children: ReactNode;
};

/** Every content section on the site: one heading pattern, one rhythm. */
export function Section({ eyebrow, title, description, action, tone = "plain", children }: Props) {
  return (
    <section data-tone={tone === "plain" ? undefined : tone} className="py-20 sm:py-24">
      <Container>
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="flex items-center gap-2.5 label text-accent">
              <span aria-hidden className="h-3 w-3 rotate-45 bg-highlight" />
              {eyebrow}
            </p>
            <h2 className="text-3xl display sm:text-4xl">{title}</h2>
            {description && <p className="text-lg text-muted-foreground">{description}</p>}
          </div>
          {action}
        </Reveal>
        {children}
      </Container>
    </section>
  );
}
