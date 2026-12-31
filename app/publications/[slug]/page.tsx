import { notFound } from "next/navigation";
import { proposals, studies } from "@/content/proposals";
import { studyVisuals } from "@/content/study-visuals";
import {
  StudyHero,
  StudyLiterature,
  StudyMethod,
  StudyPipeline,
  StudyResults,
  StudySources,
} from "@/modules/publications";
import { getMedia } from "@/shared/lib/media";
import { neighbours } from "@/shared/lib/neighbours";
import { pageMetadata } from "@/shared/lib/seo";
import { Pager } from "@/shared/ui/creative/pager";
import { Icon } from "@/shared/ui/icon";
import { Panel } from "@/shared/ui/panel";
import { Section } from "@/shared/ui/sections/section";

export function generateStaticParams() {
  return proposals.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/publications/[slug]">) {
  const { slug } = await params;
  const proposal = proposals.find((p) => p.id === slug);
  return proposal ? pageMetadata(proposal.title, proposal.summary, `/publications/${slug}`) : {};
}

export default async function ProposalPage({ params }: PageProps<"/publications/[slug]">) {
  const { slug } = await params;
  const index = proposals.findIndex((p) => p.id === slug);
  const proposal = proposals[index];
  if (!proposal) notFound();
  const study = studies[proposal.id];
  const visual = studyVisuals[proposal.id];
  const [previous, next] = neighbours(proposals, index).map((p) => ({
    href: `/publications/${p.id}`,
    title: p.title,
    icon: p.icon,
  }));

  return (
    <>
      <StudyHero
        icon={proposal.icon}
        title={proposal.title}
        summary={proposal.summary}
        tags={proposal.tags}
        image={getMedia(visual.image)}
      />
      <Section eyebrow="The question" title={study.question}>
        <ol className="grid gap-4 md:grid-cols-3">
          {study.objectives.map((objective, step) => (
            <li key={objective}>
              <Panel className="flex h-full items-center gap-4 p-5">
                <span aria-hidden className="gradient-text text-5xl display">
                  0{step + 1}
                </span>
                <p>{objective}</p>
              </Panel>
            </li>
          ))}
        </ol>
      </Section>
      <Section eyebrow="Literature" title="Where the idea connects">
        <StudyLiterature papers={visual.papers} idea={proposal.title} />
      </Section>
      <div id="method" className="scroll-mt-16">
        <Section tone="sand" eyebrow="Method" title="How we plan to do it">
          <div className="space-y-12">
            <StudyPipeline {...visual} />
            <StudyMethod steps={study.method} />
          </div>
        </Section>
      </div>
      <Section eyebrow="Sources" title="Where the information comes from">
        <StudySources sources={study.data} />
      </Section>
      <Section tone="blush" eyebrow="Results" title="What we will measure">
        <StudyResults results={study.results} metrics={study.metrics} comparisons={visual.comparisons} />
      </Section>
      <Section eyebrow="Limits" title="What could hold it back">
        <ul className="flex flex-wrap gap-3">
          {study.risks.map((risk) => (
            <li key={risk} className="flex items-center gap-3 rounded-full bg-card px-5 py-3 surface">
              <Icon name="scale" className="size-5 shrink-0 text-accent" />
              {risk}
            </li>
          ))}
        </ul>
      </Section>
      <Pager previous={previous} next={next} />
    </>
  );
}
