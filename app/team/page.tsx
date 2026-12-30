import { pages } from "@/content/pages";
import { ClosingCta } from "@/modules/home";
import { LeadFeature, MemberGrid, TeamPanels } from "@/modules/team";
import { getMembers } from "@/modules/team/server";
import { PageHeader } from "@/shared/layout/page-header";
import { pageMetadata } from "@/shared/lib/seo";
import { Section } from "@/shared/ui/section";

export const metadata = pageMetadata("Team", pages.team.description, "/team");

export default async function TeamPage() {
  const members = await getMembers();
  return (
    <>
      <PageHeader {...pages.team} />
      <Section eyebrow="Together" title="Five researchers">
        <TeamPanels members={members} />
      </Section>
      <Section eyebrow="Leadership" title="Team lead">
        {members
          .filter((m) => m.isLead)
          .map((lead) => (
            <LeadFeature key={lead.slug} member={lead} />
          ))}
      </Section>
      <Section eyebrow="Members" title="Researchers">
        <MemberGrid members={members.filter((m) => !m.isLead)} />
      </Section>
      <ClosingCta />
    </>
  );
}
