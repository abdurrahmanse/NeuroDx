import { cn } from "@/shared/lib/cn";
import { Icon } from "@/shared/ui/icon";
import { IconBadge } from "@/shared/ui/icon-badge";
import { Progress } from "@/shared/ui/sliders/progress";
import type { Note } from "../domain/note.schema";

type Props = { note: Note; active: boolean; playing: boolean; delay: number; onSelect: () => void };

export function NoteSpine({ note, active, playing, delay, onSelect }: Props) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onSelect}
      className={cn(
        "fx-bloom flex h-full w-full items-center gap-4 rounded-2xl bg-card p-4 text-left transition",
        active ? "surface-lift" : "surface-sm hover:-translate-y-1",
      )}
    >
      <IconBadge tone={active ? "solid" : "soft"} className="size-12 rounded-xl">
        <Icon name={note.icon} className="size-5" />
      </IconBadge>
      <span className="text-sm">{note.title}</span>
      {active && <Progress delay={delay} playing={playing} />}
    </button>
  );
}
