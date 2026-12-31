import Link from "next/link";
import { ArrowRight } from "@/shared/ui/arrows";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Panel } from "@/shared/ui/panel";
import type { Member } from "../domain/member.schema";
import { MemberPhoto } from "./member-photo";

/** Portrait, name and what the person does. */
export function ProfileIntro({ member }: { member: Member }) {
  return (
    <Panel className="group grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <MemberPhoto member={member} preload sizes="(min-width: 768px) 40vw, 100vw" />
      <div className="space-y-5 self-center p-7 sm:p-12">
        <Badge className="bg-accent-soft text-accent">{member.role}</Badge>
        <h1 className="text-4xl display sm:text-5xl">{member.name}</h1>
        <p className="text-xl text-accent">{member.headline}</p>
        <p className="max-w-xl text-lg text-muted-foreground">{member.bio}</p>
        <Button asChild>
          <Link href="/contact">
            Work with the team <ArrowRight />
          </Link>
        </Button>
      </div>
    </Panel>
  );
}
