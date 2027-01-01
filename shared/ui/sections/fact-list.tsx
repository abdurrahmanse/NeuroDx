import { cn } from "@/shared/lib/cn";
import { IconBadge } from "@/shared/ui/icon-badge";
import { Icon } from "@/shared/ui/icon";
import { Panel } from "@/shared/ui/panel";

export type Fact = { value: string; label: string; icon: string };

/** Key facts beside a page hero, as icon tiles. */
export function FactList({ facts }: { facts: Fact[] }) {
  return (
    // Three facts sit in one row on a tablet, where the list has the full width.
    <ul
      className={cn(
        "grid grid-cols-2 gap-3",
        facts.length === 3 && "md:max-lg:grid-cols-3 md:max-lg:*:col-span-1",
      )}
    >
      {facts.map((fact, index) => (
        <li key={fact.label} className={index === 0 && facts.length % 2 ? "col-span-2" : undefined}>
          <Panel className="h-full p-4 sm:p-6">
            <IconBadge tone="soft" className="size-11">
              <Icon name={fact.icon} className="size-5" />
            </IconBadge>
            <p className="mt-4 text-xl display sm:text-2xl">{fact.value}</p>
            <p className="text-sm text-muted-foreground">{fact.label}</p>
          </Panel>
        </li>
      ))}
    </ul>
  );
}
