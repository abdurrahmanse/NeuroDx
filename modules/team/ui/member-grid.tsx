import { CardGrid } from "@/shared/ui/card-grid";
import type { Member } from "../domain/member.schema";
import { MemberCard } from "./member-card";

export function MemberGrid({ members }: { members: Member[] }) {
  return (
    <CardGrid
      columns={3}
      items={members}
      getKey={(m) => m.slug}
      renderItem={(m) => <MemberCard member={m} />}
    />
  );
}
