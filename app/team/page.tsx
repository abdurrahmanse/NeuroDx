import { PageGuide } from "@/shared/ui/page-guide";
import { contentMetadata, getContent } from "@/modules/content/server";
import { TeamTree } from "@/modules/team";
import { getMembers } from "@/modules/team/server";
import { fillFacts } from "@/shared/lib/fill-facts";
import { CtaBand } from "@/shared/ui/sections/cta-band";
import { FactList } from "@/shared/ui/sections/fact-list";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

export const generateMetadata = contentMetadata("team", "/team");

export default async function TeamPage() {
  const [{ team: page }, members, guides] = await Promise.all([
    getContent("pages"),
    getMembers(),
    getContent("guides"),
  ]);
  return (
    <>
      <PageHero
        {...page}
        guide={<PageGuide {...guides.team} />}
        aside={
          <FactList
            facts={fillFacts(page.facts, {
              members: members.length,
              lead: members.find((m) => m.isLead)?.name ?? "",
            })}
          />
        }
      />
      <Section eyebrow="Members" title="One lead, one connected team">
        <TeamTree members={members} />
      </Section>
      <CtaBand />
    </>
  );
}
