import { Icon } from "@/shared/ui/icon";
import { Panel } from "@/shared/ui/panel";
import type { Service } from "../domain/service.schema";

/** When the service suits, and what to bring to it. */
export function ServiceFit({ service }: { service: Service }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel className="space-y-4 p-7">
        <h3 className="flex items-center gap-2.5 text-xl display">
          <Icon name="target" className="size-5 shrink-0 text-accent" />A good fit when you have
        </h3>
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
        <h3 className="flex items-center gap-2.5 text-xl display">
          <Icon name="gift" className="size-5 shrink-0 text-accent" />
          What to bring
        </h3>
        <ol className="space-y-3">
          {service.bring.map((item, index) => (
            <li key={item} className="flex items-center gap-4 p-2">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent-fill text-accent-foreground">
                {index + 1}
              </span>
              {item}
            </li>
          ))}
        </ol>
      </Panel>
    </div>
  );
}
