import { Icon } from "@/shared/ui/icon";
import { cn } from "@/shared/lib/cn";

export type Choice = { value: string; label: string };

type Props = { legend: string; choices: Choice[]; value?: string; onChange: (value: string) => void };

/** Optional single choice as chips; press again to clear. */
export function ChoiceGroup({ legend, choices, value, onChange }: Props) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {choices.map((choice) => {
          const selected = choice.value === value;
          return (
            <button
              key={choice.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(selected ? "" : choice.value)}
              className={cn(
                "rounded-full bg-muted px-4 py-1.5 text-sm transition-colors hover:bg-accent-soft",
                selected && "bg-accent-fill text-accent-foreground hover:bg-accent-fill",
              )}
            >
              <Icon name={choice.value} className="mr-2 inline size-3.5" />
              {choice.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
