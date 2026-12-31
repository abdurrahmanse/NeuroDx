"use client";

import { motion, useReducedMotion } from "motion/react";
import { Icon } from "@/shared/ui/icon";
import type { Note } from "../domain/note.schema";

const sheets = [
  { rotate: -9, x: -22, tone: "bg-accent-soft" },
  { rotate: 7, x: 22, tone: "bg-muted" },
];

/** A note as a small stack of paper that fans out, its own headings written on top. */
export function NoteCover({ note }: { note: Note }) {
  const still = useReducedMotion();
  return (
    <div aria-hidden className="relative mx-auto aspect-[4/5] w-full max-w-64">
      {sheets.map((sheet) => (
        <motion.span
          key={sheet.rotate}
          className={`absolute inset-0 rounded-3xl surface ${sheet.tone}`}
          initial={{ rotate: 0, x: 0 }}
          animate={{ rotate: sheet.rotate, x: sheet.x }}
          transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.1 }}
        />
      ))}
      <motion.div
        className="absolute inset-0 flex flex-col justify-between rounded-3xl bg-card p-6 surface-lift"
        animate={still ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="flex size-16 items-center justify-center rounded-2xl bg-accent-fill text-accent-foreground">
          <Icon name={note.icon} className="size-7" />
        </span>
        <ul className="space-y-3">
          {note.outline.slice(0, 5).map((heading, index) => (
            <li key={heading} className="space-y-1.5">
              <span className="block truncate text-xs text-muted-foreground">{heading}</span>
              <motion.span
                className="block h-1.5 origin-left rounded-full bg-accent/40"
                style={{ width: `${92 - (index % 3) * 18}%` }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.12 }}
              />
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
