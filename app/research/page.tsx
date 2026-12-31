import { PageGuide } from "@/shared/ui/page-guide";
import { contentMetadata, getContent } from "@/modules/content/server";
import { DomainExplorer } from "@/modules/research";
import { getAreas } from "@/modules/research/server";
import { fillFacts } from "@/shared/lib/fill-facts";
import { CtaBand } from "@/shared/ui/sections/cta-band";
import { FactList } from "@/shared/ui/sections/fact-list";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

export const generateMetadata = contentMetadata("research", "/research");

export default async function ResearchPage() {
  const [{ research: page }, areas, guides] = await Promise.all([
    getContent("pages"),
    getAreas(),
    getContent("guides"),
  ]);
  const unique = (values: string[]) => String(new Set(values).size);
  return (
    <>
      <PageHero
        {...page}
        guide={<PageGuide {...guides.research} />}
        aside={
          <FactList
            facts={fillFacts(page.facts, {
              areas: areas.length,
              categories: unique(areas.map((a) => a.category)),
              methods: unique(areas.flatMap((a) => [...a.methods])),
            })}
          />
        }
      />
      <Section eyebrow="Explore" title="Find your field">
        <DomainExplorer areas={areas} />
      </Section>
      <CtaBand />
    </>
  );
}
