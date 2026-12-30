import { Icon, type IconName } from "@/shared/ui/icon";
import { Panel } from "@/shared/ui/panel";

export type Fact = { value: string; label: string; icon: IconName };

/** Key facts beside a page hero, as icon tiles. */
export function FactList({ facts }: { facts: Fact[] }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {facts.map((fact, index) => (
        <Panel key={fact.label} className={index === 0 && facts.length % 2 ? "p-6 sm:col-span-2" : "p-6"}>
          <span className="flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent">
            <Icon name={fact.icon} className="size-5" />
          </span>
          <dd className="mt-4 text-2xl display">{fact.value}</dd>
          <dt className="text-sm text-muted-foreground">{fact.label}</dt>
        </Panel>
      ))}
    </dl>
  );
}
