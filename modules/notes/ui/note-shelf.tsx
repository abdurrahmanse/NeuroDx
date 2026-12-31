"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { ArrowPill } from "@/shared/ui/arrow-pill";
import { SliderControls } from "@/shared/ui/media/slider-controls";
import { useRotation } from "@/shared/ui/sliders/use-rotation";
import { TagList } from "@/shared/ui/tag-list";
import type { Note } from "../domain/note.schema";
import { NoteCover } from "./note-cover";
import { NoteMeta } from "./note-meta";

/** The notes held like a hand of cards; the chosen one is drawn up and read out below. */
export function NoteShelf({ notes }: { notes: Note[] }) {
  const count = notes.length;
  const { ref, active, setActive, hold } = useRotation(count, 6000);
  const note = notes[active];
  const move = (step: number) => setActive((active + step + count) % count);
  const middle = (count - 1) / 2;

  return (
    <div ref={ref} {...hold} className="space-y-8 overflow-x-clip text-center">
      {/* The room underneath keeps the tilted cards clear of the words. */}
      <ul className="flex justify-center pt-12 pb-24 max-sm:[zoom:0.48] max-sm:pb-16">
        {notes.map((item, index) => {
          const fan = index - middle;
          const drawn = index === active;
          return (
            <motion.li
              key={item.slug}
              className="-mx-6 w-60"
              initial={{ rotate: 0, y: 60 }}
              animate={{
                rotate: drawn ? 0 : fan * 11,
                y: drawn ? -36 : Math.abs(fan) * 24,
                scale: drawn ? 1.06 : 0.92,
              }}
              transition={{ type: "spring", stiffness: 170, damping: 18 }}
              style={{
                zIndex: drawn ? count : count - Math.abs(index - active),
                transformOrigin: "50% 130%",
              }}
            >
              <button
                type="button"
                aria-label={`${item.outline.join(" ")} — ${item.title}`}
                aria-pressed={drawn}
                onClick={() => setActive(index)}
                className="block w-full text-left"
              >
                <NoteCover note={item} />
              </button>
            </motion.li>
          );
        })}
      </ul>
      <AnimatePresence mode="wait">
        <motion.article
          key={note.slug}
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.25 }}
          className="mx-auto flex min-h-64 max-w-2xl flex-col items-center gap-4"
        >
          <h3 className="text-3xl display sm:text-4xl">{note.title}</h3>
          <p className="text-lg text-muted-foreground">{note.summary}</p>
          <NoteMeta note={note} className="justify-center" />
          <TagList tags={note.tags} className="justify-center" />
          <Link href={`/notes/${note.slug}`} className="group inline-block rounded-full">
            <ArrowPill>Read this note</ArrowPill>
          </Link>
        </motion.article>
      </AnimatePresence>
      <SliderControls index={active} count={count} previous={() => move(-1)} next={() => move(1)} />
    </div>
  );
}
