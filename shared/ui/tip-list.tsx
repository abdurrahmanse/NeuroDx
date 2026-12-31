import { Icon } from "./icon";
import { IconBadge } from "./icon-badge";
import { Panel } from "./panel";

export type Card = { icon: string; title: string; text: string };

/** Short pieces of advice, one under another. */
export function TipList({ tips }: { tips: Card[] }) {
  return tips.map(({ icon, title, text }) => (
    <Panel key={title} className="flex gap-4 p-5">
      <IconBadge tone="soft" className="size-10 rounded-lg">
        <Icon name={icon} className="size-5" />
      </IconBadge>
      <div>
        <h3 className="text-sm font-bold">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{text}</p>
      </div>
    </Panel>
  ));
}
