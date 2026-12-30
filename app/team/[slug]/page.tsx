import { notFound } from "next/navigation";
import { Pager } from "@/shared/ui/creative/pager";
import { MemberProfile } from "@/modules/team";
import { getMember, getMembers } from "@/modules/team/server";
import { pageMetadata } from "@/shared/lib/seo";

export async function generateStaticParams() {
  return (await getMembers()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/team/[slug]">) {
  const member = await getMember((await params).slug);
  return member ? pageMetadata(member.name, `${member.name}, ${member.role}`, `/team/${member.slug}`) : {};
}

export default async function MemberPage({ params }: PageProps<"/team/[slug]">) {
  const member = await getMember((await params).slug);
  if (!member) notFound();
  const members = await getMembers();
  const index = members.findIndex((m) => m.slug === member.slug);
  const neighbour = (step: number) => {
    const other = members[(index + step + members.length) % members.length];
    return { href: `/team/${other.slug}`, title: other.name, icon: "users" };
  };
  return (
    <>
      <MemberProfile member={member} />
      <Pager previous={neighbour(-1)} next={neighbour(1)} />
    </>
  );
}
