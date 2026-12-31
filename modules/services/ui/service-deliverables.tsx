import { Tilt } from "@/shared/ui/creative/tilt";
import { Icon } from "@/shared/ui/icon";
import { Panel } from "@/shared/ui/panel";

export function ServiceDeliverables({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {items.map((item, index) => (
        <li key={item}>
          <Tilt className="h-full">
            <Panel className="flex h-full min-h-56 flex-col justify-between p-7">
              <span aria-hidden className="text-7xl display text-accent/20">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="flex items-center gap-3 text-xl display">
                <Icon name="check" className="size-5 text-accent" />
                {item}
              </p>
            </Panel>
          </Tilt>
        </li>
      ))}
    </ul>
  );
}
