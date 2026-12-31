import { Icon } from "./icon";
import { Reveal } from "./motion/reveal";
import { Panel } from "./panel";
import type { Card } from "./tip-list";

/** Plain statements in a two-column grid. */
export function InfoGrid({ items }: { items: Card[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {items.map((item, index) => (
        <li key={item.title}>
          <Reveal delay={(index % 2) * 0.08} className="h-full">
            <Panel className="h-full space-y-3 p-7">
              <Icon name={item.icon} className="size-8 text-accent" />
              <h3 className="text-xl display">{item.title}</h3>
              <p className="text-muted-foreground">{item.text}</p>
            </Panel>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
