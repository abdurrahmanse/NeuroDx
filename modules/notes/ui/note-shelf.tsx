"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { cn } from "@/shared/lib/cn";
import { ArrowPill } from "@/shared/ui/arrow-pill";
import { TagList } from "@/shared/ui/tag-list";
import { useRotation } from "@/shared/ui/sliders/use-rotation";
import type { Note } from "../domain/note.schema";
import { NoteCover } from "./note-cover";
import { NoteMeta } from "./note-meta";
import { NoteSpine } from "./note-spine";

/** One note opened wide, the others standing beside it as spines. */
export function NoteShelf({ notes }: { notes: Note[] }) {
  const { ref, active, setActive, playing, hold, delay } = useRotation(notes.length, 7000);
  const note = notes[active];

  return (
    <div ref={ref} {...hold} className="space-y-6">
      <div className="overflow-hidden rounded-3xl bg-card surface">
        <AnimatePresence mode="wait">
          <motion.article
            key={note.slug}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -80 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-center gap-10 p-8 sm:p-12 md:grid-cols-[1fr_minmax(0,18rem)]"
          >
            <div className="space-y-5">
              <span aria-hidden className="block text-7xl display text-accent/25 sm:text-8xl">
                0{active + 1}
              </span>
              <h3 className="text-3xl display sm:text-5xl">{note.title}</h3>
              <p className="max-w-xl text-lg text-muted-foreground">{note.summary}</p>
              <NoteMeta note={note} />
              <TagList tags={note.tags} />
              <Link href={`/notes/${note.slug}`} className="group inline-block rounded-full">
                <ArrowPill>Read this note</ArrowPill>
              </Link>
            </div>
            <NoteCover note={note} />
          </motion.article>
        </AnimatePresence>
      </div>
      <ul className={cn("grid gap-3", notes.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2")}>
        {notes.map((item, index) => (
          <li key={item.slug}>
            <NoteSpine
              note={item}
              active={index === active}
              playing={playing}
              delay={delay}
              onSelect={() => setActive(index)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
