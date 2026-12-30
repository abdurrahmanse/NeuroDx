import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/shared/ui/button";
import { ParallaxImage } from "@/shared/ui/media/parallax-image";
import { Reveal } from "@/shared/ui/motion/reveal";
import { ScrollText } from "@/shared/ui/motion/scroll-text";
import { Section } from "@/shared/ui/section";
import { TagList } from "@/shared/ui/tag-list";
import { IndexLabel } from "@/shared/ui/index-label";
import type { ResearchArea } from "../domain/research-area.schema";

export function DomainDetail({ area }: { area: ResearchArea }) {
  return (
    <>
      <Section eyebrow="Overview" title="Why it matters">
        <ScrollText text={area.description} className="max-w-4xl display text-3xl leading-snug sm:text-5xl" />
      </Section>
      <Section eyebrow="Open questions" title="What we would ask">
        <ol className="grid gap-px border bg-border md:grid-cols-3">
          {area.questions.map((question, index) => (
            <li key={question} className="bg-background p-8 transition-colors hover:bg-card">
              <Reveal delay={index * 0.1}>
                <IndexLabel index={index} />
                <p className="mt-6 display text-2xl">{question}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>
      <section className="grid border-b lg:grid-cols-2">
        <ParallaxImage image={area.image} sizes="(min-width: 1024px) 50vw, 100vw" className="min-h-80" />
        <div className="space-y-10 px-6 py-16 sm:px-14">
          <div>
            <h2 className="display text-4xl">Methods</h2>
            <TagList tags={area.methods} className="mt-5" />
          </div>
          <div>
            <h2 className="display text-4xl">Data we would work with</h2>
            <TagList tags={area.data} className="mt-5" />
          </div>
          <Button asChild>
            <Link href={`/contact?domain=${area.slug}`}>
              Discuss a project <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
