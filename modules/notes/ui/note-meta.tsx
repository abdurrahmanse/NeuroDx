import { formatDate } from "@/shared/lib/format";
import { cn } from "@/shared/lib/cn";
import { Icon } from "@/shared/ui/icon";
import type { Note } from "../domain/note.schema";

/** When it was written and how long it takes. */
export function NoteMeta({ note, className }: { note: Note; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground", className)}>
      <span className="flex items-center gap-2">
        <Icon name="calendar" className="size-3.5 text-accent" />
        {formatDate(note.date)}
      </span>
      <span className="flex items-center gap-2">
        <Icon name="clock" className="size-3.5 text-accent" />
        {note.readingTime}
      </span>
      <span className="flex items-center gap-2">
        <Icon name="layers" className="size-3.5 text-accent" />
        {note.outline.length} parts
      </span>
    </p>
  );
}
