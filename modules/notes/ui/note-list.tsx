import Link from "next/link";
import { formatDate } from "@/shared/lib/format";
import type { Note } from "../domain/note.schema";

export function NoteList({ notes }: { notes: Note[] }) {
  return (
    <ul className="border-t">
      {notes.map((note) => (
        <li key={note.slug} className="border-b">
          <Link href={`/notes/${note.slug}`} className="group grid gap-2 py-8 md:grid-cols-[12rem_1fr]">
            <p className="font-mono text-xs text-muted-foreground">{formatDate(note.date)}</p>
            <div>
              <h3 className="text-xl font-medium group-hover:text-accent">{note.title}</h3>
              <p className="mt-2 text-muted-foreground">{note.summary}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
