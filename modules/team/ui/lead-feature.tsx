import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/shared/ui/button";
import { Eyebrow } from "@/shared/ui/eyebrow";
import { Reveal } from "@/shared/ui/motion/reveal";
import { Card } from "@/shared/ui/card";
import type { Member } from "../domain/member.schema";
import { MemberPhoto } from "./member-photo";

export function LeadFeature({ member }: { member: Member }) {
  return (
    <Reveal>
      <Card className="group grid items-center gap-8 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-12">
        <MemberPhoto member={member} sizes="(min-width: 768px) 288px, 100vw" />
        <div className="space-y-5">
          <Eyebrow>{member.role}</Eyebrow>
          <h2 className="display text-4xl sm:text-6xl">{member.name}</h2>
          <p className="max-w-md text-muted-foreground">{member.bio || "Leads the NeuroDx research team."}</p>
          <Button asChild variant="outline">
            <Link href={`/team/${member.slug}`}>
              View profile <ArrowRight />
            </Link>
          </Button>
        </div>
      </Card>
    </Reveal>
  );
}
