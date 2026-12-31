import { IconBadge } from "@/shared/ui/icon-badge";
import Link from "next/link";
import { formatDate } from "@/shared/lib/format";
import { ArrowRight } from "@/shared/ui/arrows";
import { Icon } from "@/shared/ui/icon";
import { Reveal } from "@/shared/ui/motion/reveal";
import { Panel } from "@/shared/ui/panel";
import { TagList } from "@/shared/ui/tag-list";
import type { Note } from "../domain/note.schema";

const marks = ["list", "search", "scale"];

/** A timeline, newest first. */
export function NoteList({ notes }: { notes: Note[] }) {
  return (
    <ol className="relative space-y-6 before:absolute before:inset-y-6 before:left-6 before:w-px before:bg-border">
      {notes.map((note, index) => (
        <li key={note.slug} className="relative pl-16">
          <IconBadge tone="card" className="absolute top-6 left-0 size-12 surface">
            <Icon name={marks[index % marks.length]} className="size-5" />
          </IconBadge>
          <Reveal delay={index * 0.08}>
            <Link href={`/notes/${note.slug}`} className="group block">
              <Panel className="space-y-3 p-6">
                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Icon name="clock" className="size-3.5" />
                  {formatDate(note.date)} · {note.readingTime}
                </p>
                <h3 className="flex items-center justify-between gap-4 text-xl display">
                  {note.title}
                  <ArrowRight className="size-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
                </h3>
                <p className="text-sm text-muted-foreground">{note.summary}</p>
                <TagList tags={note.tags} />
              </Panel>
            </Link>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
