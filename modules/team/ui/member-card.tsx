import Link from "next/link";
import type { Member } from "../domain/member.schema";
import { MemberPhoto } from "./member-photo";

export function MemberCard({ member }: { member: Member }) {
  return (
    <Link
      href={`/team/${member.slug}`}
      className="group block border bg-card p-3 transition-all hover:-translate-1 hover:-rotate-1"
    >
      <MemberPhoto member={member} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" />
      <p className="mt-4 display text-xl">{member.name}</p>
      <p className="mt-2 flex justify-between border-t pt-2 label">
        <span className={member.isLead ? "text-accent" : undefined}>{member.role}</span>
        <span aria-hidden>→</span>
      </p>
    </Link>
  );
}
