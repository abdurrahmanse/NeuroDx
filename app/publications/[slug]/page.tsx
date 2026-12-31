import { createDetailRoute } from "@/shared/lib/detail-route";
import { getContent } from "@/modules/content/server";
import { getProposals } from "@/modules/publications/server";
import {
  StudyHero,
  StudyLiterature,
  StudyMethod,
  StudyPipeline,
  StudyResults,
  StudySources,
} from "@/modules/publications";
import { getMedia } from "@/shared/lib/media";
import { Pager } from "@/shared/ui/creative/pager";
import { Icon } from "@/shared/ui/icon";
import { Panel } from "@/shared/ui/panel";
import { Section } from "@/shared/ui/sections/section";

const route = createDetailRoute({
  all: getProposals,
  base: "/publications",
  slug: (proposal) => proposal.id,
  title: (proposal) => proposal.title,
  description: (proposal) => proposal.summary,
  icon: (proposal) => proposal.icon,
});

export const { generateStaticParams, generateMetadata } = route;

export default async function ProposalPage(props: PageProps<"/publications/[slug]">) {
  const { item: proposal, previous, next } = await route.load(props);
  const { study, visual } = proposal;
  const { stages, splits } = await getContent("study");
  return (
    <>
      <StudyHero
        icon={proposal.icon}
        title={proposal.title}
        summary={proposal.summary}
        tags={proposal.tags}
        image={getMedia(visual.image)}
        stages={stages}
        stage={proposal.stage}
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
        <StudySources sources={study.data} splits={splits} />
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
