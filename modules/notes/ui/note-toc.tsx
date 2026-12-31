"use client";

import { motion } from "motion/react";
import { useActiveHeading } from "@/shared/hooks/use-active-heading";
import { cn } from "@/shared/lib/cn";
import { ReadingRing } from "@/shared/ui/motion/reading-ring";

/** The parts of the note, lit as you reach them. */
export function NoteToc({ target }: { target: string }) {
  const { headings, active } = useActiveHeading(target);
  return (
    <nav aria-label="In this note" className="space-y-5 rounded-2xl bg-card p-5 surface">
      <div className="flex items-center gap-3">
        <ReadingRing />
        <p className="label text-accent">In this note</p>
      </div>
      <ol className="space-y-1">
        {headings.map((heading, index) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              aria-current={heading.id === active ? "location" : undefined}
              className={cn(
                "relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:text-foreground",
                heading.id === active ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {heading.id === active && (
                <motion.span
                  layoutId="toc-mark"
                  className="absolute inset-0 -z-10 rounded-lg bg-accent-soft"
                />
              )}
              <span className="text-accent">{index + 1}</span>
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
