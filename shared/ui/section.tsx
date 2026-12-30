import type { ReactNode } from "react";
import { Container } from "./container";
import { Reveal } from "./motion/reveal";

type SectionProps = {
  eyebrow?: string;
  title?: string;
  action?: ReactNode;
  children: ReactNode;
};

export function Section({ eyebrow, title, action, children }: SectionProps) {
  return (
    <section className="border-b py-24 sm:py-32">
      <Container>
        {title && (
          <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-4">
              <p className="label text-accent">{eyebrow}</p>
              <h2 className="display text-4xl sm:text-6xl">{title}</h2>
            </div>
            {action}
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  );
}
