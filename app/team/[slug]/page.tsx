import { createDetailRoute } from "@/shared/lib/detail-route";
import { Pager } from "@/shared/ui/creative/pager";
import { byAuthor, PublicationList } from "@/modules/publications";
import { getPublications } from "@/modules/publications/server";
import { MemberProfile } from "@/modules/team";
import { siteConfig } from "@/content/site";
import { isDemoLink } from "@/modules/team";
import { JsonLd } from "@/shared/lib/json-ld";
import { getMembers } from "@/modules/team/server";

const route = createDetailRoute({
  all: getMembers,
  base: "/team",
  slug: (member) => member.slug,
  title: (member) => member.name,
  description: (member) => `${member.name}, ${member.role}. ${member.headline}.`,
  icon: () => "users",
});

export const { generateStaticParams, generateMetadata } = route;
// Prerendered in full; see `route.page`.
export const instant = false;

export default route.page(async ({ item: member, previous, next }) => {
  const papers = byAuthor(await getPublications(), member.name);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: member.name,
          jobTitle: member.role,
          description: member.headline,
          affiliation: { "@type": "ResearchOrganization", name: siteConfig.name },
          // Placeholders are not this person, so search engines are not told they are.
          sameAs: Object.values(member.links).filter((url) => url && !isDemoLink(url)),
        }}
      />
      <MemberProfile
        member={member}
        publications={
          papers.length > 0 ? (
            <PublicationList publications={papers} />
          ) : (
            <p className="mt-3 text-muted-foreground">
              No publications are listed yet. Papers will appear here automatically once they are added.
            </p>
          )
        }
      />
      <Pager previous={previous} next={next} />
    </>
  );
});
