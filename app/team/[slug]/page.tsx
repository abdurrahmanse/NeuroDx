import { notFound } from "next/navigation";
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
  return <MemberProfile member={member} />;
}
