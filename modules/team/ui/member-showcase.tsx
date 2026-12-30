import { ExpandSlider } from "@/shared/ui/sliders/expand-slider";
import type { Member } from "../domain/member.schema";

export function MemberShowcase({ members }: { members: Member[] }) {
  return (
    <ExpandSlider
      tall
      items={members.map((member) => ({
        id: member.slug,
        icon: member.isLead ? "lead" : "computer",
        title: member.name,
        text: member.role,
        image: member.photo,
        href: `/team/${member.slug}`,
      }))}
    />
  );
}
