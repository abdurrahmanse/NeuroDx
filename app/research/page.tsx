import { pages } from "@/content/pages";
import { DomainExplorer } from "@/modules/research";
import { getAreas } from "@/modules/research/server";
import { pageMetadata } from "@/shared/lib/seo";
import { CtaBand } from "@/shared/ui/sections/cta-band";
import { FactList } from "@/shared/ui/sections/fact-list";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

export const metadata = pageMetadata("Research", pages.research.description, "/research");

export default async function ResearchPage() {
  const areas = await getAreas();
  const unique = (values: string[]) => String(new Set(values).size);
  return (
    <>
      <PageHero
        {...pages.research}
        aside={
          <FactList
            facts={[
              { icon: "map", label: "Research areas", value: String(areas.length) },
              { icon: "layers", label: "Categories", value: unique(areas.map((a) => a.category)) },
              { icon: "flask", label: "Methods listed", value: unique(areas.flatMap((a) => [...a.methods])) },
            ]}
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
