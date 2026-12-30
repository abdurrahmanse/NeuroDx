import { FaArrowLeft as ArrowLeft } from "react-icons/fa6";
import Link from "next/link";
import { Badge } from "@/shared/ui/badge";
import { Container } from "@/shared/ui/container";
import { Panel } from "@/shared/ui/panel";
import { SocialLinks } from "@/shared/ui/social-links";
import { TagList } from "@/shared/ui/tag-list";
import type { Member } from "../domain/member.schema";
import { MemberPhoto } from "./member-photo";

export function MemberProfile({ member }: { member: Member }) {
  return (
    <Container className="py-14 sm:py-20">
      <Link
        href="/team"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> All members
      </Link>
      <Panel className="group mt-6 grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <MemberPhoto member={member} preload sizes="(min-width: 768px) 40vw, 100vw" />
        <div className="space-y-5 self-center p-8 sm:p-12">
          <Badge className="bg-accent-soft text-accent">{member.role}</Badge>
          <h1 className="text-4xl display sm:text-5xl">{member.name}</h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            {member.bio || "A full profile is coming soon."}
          </p>
          <TagList tags={member.interests} />
          <SocialLinks links={member.links} />
        </div>
      </Panel>
    </Container>
  );
}
