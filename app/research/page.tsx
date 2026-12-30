import { pages } from "@/content/pages";
import { siteConfig } from "@/content/site";
import { methodRings } from "@/content/slides";
import { ClosingCta } from "@/modules/home";
import { getStages } from "@/modules/process/server";
import { DomainExplorer } from "@/modules/research";
import { getAreas } from "@/modules/research/server";
import { ResearchSystems } from "@/modules/systems";
import { getMembers } from "@/modules/team/server";
import { PageHeader } from "@/shared/layout/page-header";
import { pageMetadata } from "@/shared/lib/seo";
import { Orbit } from "@/shared/ui/motion/orbit";
import { Section } from "@/shared/ui/section";

export const metadata = pageMetadata("Research", pages.research.description, "/research");

export default async function ResearchPage() {
  const [areas, stages, members] = await Promise.all([getAreas(), getStages(), getMembers()]);
  const branches = stages.map((s) => ({ id: s.id, title: s.title, leaves: s.keywords, href: "/process" }));

  return (
    <>
      <PageHeader {...pages.research} />
      <Section eyebrow="Application areas" title="Pick a field">
        <DomainExplorer areas={areas} />
      </Section>
      <Section eyebrow="Systems" title="Connected, step by step">
        <ResearchSystems teamName={siteConfig.name} branches={branches} members={members} />
      </Section>
      <Section eyebrow="Toolkit" title="Methods in our orbit">
        <Orbit rings={methodRings} label="Question" />
      </Section>
      <ClosingCta />
    </>
  );
}
