import { IconHeading } from "@/shared/ui/icon-heading";
import { IconBadge } from "@/shared/ui/icon-badge";
import { Icon } from "@/shared/ui/icon";
import { Panel } from "@/shared/ui/panel";
import type { Service } from "../domain/service.schema";

/** When the service suits, and what to bring to it. */
export function ServiceFit({ service }: { service: Service }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel className="space-y-4 p-7">
        <IconHeading as="h3" icon="target" className="text-xl">
          A good fit when you have
        </IconHeading>
        <ul className="space-y-3">
          {service.goodFor.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-xl bg-muted p-4 transition-transform hover:translate-x-2"
            >
              <Icon name="lightbulb" className="size-5 shrink-0 text-accent" />
              {item}
            </li>
          ))}
        </ul>
      </Panel>
      <Panel className="space-y-4 p-7">
        <IconHeading as="h3" icon="gift" className="text-xl">
          What to bring
        </IconHeading>
        <ol className="space-y-3">
          {service.bring.map((item, index) => (
            <li key={item} className="flex items-center gap-4 p-2">
              <IconBadge className="size-10">{index + 1}</IconBadge>
              {item}
            </li>
          ))}
        </ol>
      </Panel>
    </div>
  );
}
