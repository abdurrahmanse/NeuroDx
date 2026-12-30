import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Container } from "@/shared/ui/container";
import { Eyebrow } from "@/shared/ui/eyebrow";
import { SocialLinks } from "@/shared/ui/social-links";
import { TagList } from "@/shared/ui/tag-list";
import type { Member } from "../domain/member.schema";
import { MemberPhoto } from "./member-photo";

export function MemberProfile({ member }: { member: Member }) {
  return (
    <div className="border-b">
      <Container className="py-12 sm:py-20">
        <Link
          href="/team"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> All members
        </Link>
        <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="group">
            <MemberPhoto member={member} preload sizes="(min-width: 768px) 40vw, 100vw" />
          </div>
          <div className="space-y-6 self-center">
            <Eyebrow>{member.role}</Eyebrow>
            <h1 className="display text-4xl sm:text-7xl">{member.name}</h1>
            <p className="max-w-xl text-muted-foreground">{member.bio || "A full profile is coming soon."}</p>
            <TagList tags={member.interests} />
            <SocialLinks links={member.links} />
          </div>
        </div>
      </Container>
    </div>
  );
}
