import { Icon, type IconName } from "@/shared/ui/icon";
import { IconHeading } from "@/shared/ui/icon-heading";
import { Panel } from "@/shared/ui/panel";

const icons: IconName[] = ["data", "lightbulb", "modelling", "map"];

export function ProfileFocus({ interests }: { interests: string[] }) {
  return (
    <Panel className="p-7 sm:p-9">
      <IconHeading icon="target" className="mb-7 text-2xl">
        Research focus
      </IconHeading>
      <ul className="grid grid-cols-2 gap-3">
        {interests.map((interest, index) => (
          <li
            key={interest}
            className="flex flex-col gap-3 rounded-2xl bg-muted p-4 text-sm transition-transform hover:-translate-y-1"
          >
            <Icon name={icons[index % icons.length]!} className="size-6 text-accent" />
            {interest}
          </li>
        ))}
      </ul>
    </Panel>
  );
}
