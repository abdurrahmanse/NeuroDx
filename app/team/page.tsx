import { pages } from "@/content/pages";
import { TeamTree } from "@/modules/team";
import { getMembers } from "@/modules/team/server";
import { pageMetadata } from "@/shared/lib/seo";
import { CtaBand } from "@/shared/ui/sections/cta-band";
import { FactList } from "@/shared/ui/sections/fact-list";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

export const metadata = pageMetadata("Team", pages.team.description, "/team");

export default async function TeamPage() {
  const members = await getMembers();
  return (
    <>
      <PageHero
        {...pages.team}
        aside={
          <FactList
            facts={[
              { icon: "users", label: "Researchers", value: String(members.length) },
              { icon: "lead", label: "Team lead", value: members.find((m) => m.isLead)?.name ?? "" },
              { icon: "computer", label: "Background", value: "Computer science" },
            ]}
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
