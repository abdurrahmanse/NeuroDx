import { Icon } from "@/shared/ui/icon";
import { IconBadge } from "@/shared/ui/icon-badge";
import { IconHeading } from "@/shared/ui/icon-heading";
import { Reveal } from "@/shared/ui/motion/reveal";
import { Panel } from "@/shared/ui/panel";
import { backgroundIcons } from "../domain/background-icons";
import type { Member } from "../domain/member.schema";

/** Study and work as a timeline. */
export function ProfileBackground({ entries }: { entries: Member["background"] }) {
  return (
    <Panel className="p-7 sm:p-9">
      <IconHeading icon="education" className="mb-7 text-2xl">
        Background
      </IconHeading>
      <ol className="relative space-y-7 before:absolute before:inset-y-3 before:left-6 before:w-0.5 before:bg-border">
        {entries.map((entry, index) => (
          <li key={entry.title} className="relative flex gap-5">
            <IconBadge className="relative size-12">
              <Icon name={backgroundIcons[entry.kind]} className="size-5" />
            </IconBadge>
            <Reveal delay={index * 0.1}>
              <h3 className="text-lg display">{entry.title}</h3>
              <p className="flex items-center gap-2 text-sm">
                <Icon name="building" className="size-3 text-accent" />
                {entry.place}
              </p>
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Icon name="calendar" className="size-3" />
                {entry.note}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
