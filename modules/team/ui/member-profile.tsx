import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "@/shared/ui/arrows";
import { Container } from "@/shared/ui/container";
import { IconHeading } from "@/shared/ui/icon-heading";
import { Panel } from "@/shared/ui/panel";
import type { Member } from "../domain/member.schema";
import { ProfileBackground } from "./profile-background";
import { ProfileFacts } from "./profile-facts";
import { ProfileFocus } from "./profile-focus";
import { ProfileIntro } from "./profile-intro";
import { ProfileLinks } from "./profile-links";

/** A one-page CV: who, what they study or do, and what they research. */
export function MemberProfile({ member, publications }: { member: Member; publications: ReactNode }) {
  return (
    <Container className="space-y-6 py-14 sm:py-20">
      <Link
        href="/team"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> All members
      </Link>
      <ProfileIntro member={member} />
      <ProfileFacts member={member} />
      <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
        <ProfileBackground entries={member.background} />
        <ProfileFocus interests={member.interests} />
      </div>
      <section className="space-y-5 pt-6">
        <IconHeading icon="link" className="text-2xl">
          Research profiles and links
        </IconHeading>
        <ProfileLinks links={member.links} />
      </section>
      <Panel className="p-7 sm:p-9">
        <IconHeading icon="literature" className="text-2xl">
          Publications
        </IconHeading>
        {publications}
      </Panel>
    </Container>
  );
}
