import { pages } from "@/content/pages";
import { siteConfig } from "@/content/site";
import { getStages } from "@/modules/process/server";
import { ResearchSystems } from "@/modules/systems";
import { getMembers } from "@/modules/team/server";
import { pageMetadata } from "@/shared/lib/seo";
import { FactList } from "@/shared/ui/sections/fact-list";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";
import { Stepper } from "@/shared/ui/stepper";

export const metadata = pageMetadata("Process", pages.process.description, "/process");

export default async function ProcessPage() {
  const [stages, members] = await Promise.all([getStages(), getMembers()]);
  return (
    <>
      <PageHero
        {...pages.process}
        aside={
          <FactList
            facts={[
              { icon: "layers", label: "Stages", value: String(stages.length) },
              { icon: "question", label: "Starts with", value: "A question" },
              { icon: "publish", label: "Ends with", value: "Paper and code" },
            ]}
          />
        }
      />
      <Section eyebrow="Stages" title="One step leads to the next">
        <Stepper
          steps={stages.map((s) => ({
            id: s.id,
            href: `/process/${s.id}`,
            title: s.title,
            text: s.summary,
            points: s.activities,
            outcome: s.output,
          }))}
        />
      </Section>
      <Section tone="blush" eyebrow="Models" title="The systems behind the work">
        <ResearchSystems
          teamName={siteConfig.name}
          members={members}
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
