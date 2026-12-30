import { formatDate } from "@/shared/lib/format";
import { TagList } from "@/shared/ui/tag-list";
import type { Note } from "../domain/note.schema";

export function NoteHeader({ note }: { note: Note }) {
  return (
    <header className="mb-12 space-y-4 pb-10">
      <p className="text-xs text-muted-foreground">
        {formatDate(note.date)} · {note.readingTime}
      </p>
      <h1 className="text-4xl display sm:text-6xl">{note.title}</h1>
      <p className="text-lg text-muted-foreground">{note.summary}</p>
      <TagList tags={note.tags} />
    </header>
  );
}
