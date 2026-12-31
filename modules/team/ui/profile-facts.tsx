import { Icon, type IconName } from "@/shared/ui/icon";
import { Panel } from "@/shared/ui/panel";
import { backgroundIcons } from "../domain/background-icons";
import type { Member } from "../domain/member.schema";

export function ProfileFacts({ member }: { member: Member }) {
  const [main] = member.background;
  const facts: { icon: IconName; label: string; value: string }[] = [
    { icon: "users", label: "Position", value: `${member.role}, NeuroDx` },
    ...(main
      ? [
          {
            icon: backgroundIcons[main.kind],
            label: main.kind === "venture" ? "Work" : "Study",
            value: main.title,
          },
        ]
      : []),
    { icon: "map", label: "Based in", value: member.location },
    { icon: "handshake", label: "Open to", value: "Research collaboration" },
  ];
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {facts
        .filter((fact) => fact.value)
        .map((fact) => (
          <Panel key={fact.label} className="p-5">
            <Icon name={fact.icon} className="size-5 text-accent" />
            <dt className="mt-3 text-xs text-muted-foreground">{fact.label}</dt>
            <dd className="text-lg display">{fact.value}</dd>
          </Panel>
        ))}
    </dl>
  );
}
