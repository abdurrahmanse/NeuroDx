import { neighbours } from "@/shared/lib/neighbours";
import { notFound } from "next/navigation";
import { Pager } from "@/shared/ui/creative/pager";
import { byAuthor, PublicationList } from "@/modules/publications";
import { getPublications } from "@/modules/publications/server";
import { MemberProfile } from "@/modules/team";
import { siteConfig } from "@/content/site";
import { JsonLd } from "@/shared/lib/json-ld";
import { getMember, getMembers } from "@/modules/team/server";
import { pageMetadata } from "@/shared/lib/seo";

export async function generateStaticParams() {
  return (await getMembers()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/team/[slug]">) {
  const member = await getMember((await params).slug);
  return member
    ? pageMetadata(member.name, `${member.name}, ${member.role}. ${member.headline}.`, `/team/${member.slug}`)
    : {};
}

export default async function MemberPage({ params }: PageProps<"/team/[slug]">) {
  const member = await getMember((await params).slug);
  if (!member) notFound();
  const members = await getMembers();
  const papers = byAuthor(await getPublications(), member.name);
  const index = members.findIndex((m) => m.slug === member.slug);
  const [previous, next] = neighbours(members, index).map((item) => ({
    href: `/team/${item.slug}`,
    title: item.name,
    icon: "users",
  }));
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
          sameAs: Object.values(member.links).filter(Boolean),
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
}
