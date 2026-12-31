import { PageGuide } from "@/shared/ui/page-guide";
import { ProcessJourney, toSteps, WorkSplit } from "@/modules/process";
import { contentMetadata, getContent } from "@/modules/content/server";
import { siteConfig } from "@/content/site";
import { getStages } from "@/modules/process/server";
import { ResearchSystems } from "@/modules/systems";
import { getMembers } from "@/modules/team/server";
import { fillFacts } from "@/shared/lib/fill-facts";
import { FactList } from "@/shared/ui/sections/fact-list";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

export const generateMetadata = contentMetadata("process", "/process");

export default async function ProcessPage() {
  const [{ process: page }, stages, members, models, guides, work] = await Promise.all([
    getContent("pages"),
    getStages(),
    getMembers(),
    getContent("systems"),
    getContent("guides"),
    getContent("work"),
  ]);
  return (
    <>
      <PageHero
        {...page}
        guide={<PageGuide {...guides.process} />}
        aside={<FactList facts={fillFacts(page.facts, { stages: stages.length })} />}
      />
      <Section eyebrow="Stages" title="One step leads to the next">
        <ProcessJourney steps={toSteps(stages)} />
      </Section>
      <Section tone="sand" eyebrow="Working with us" title="Who does what">
        <WorkSplit stages={stages} work={work} />
      </Section>
      <Section tone="blush" eyebrow="Models" title="The systems behind the work">
        <ResearchSystems
          teamName={siteConfig.name}
          members={members}
          models={models}
          branches={stages.map((s) => ({
            id: s.id,
            href: `/process/${s.id}`,
            title: s.title,
            leaves: s.keywords,
          }))}
        />
      </Section>
    </>
  );
}
