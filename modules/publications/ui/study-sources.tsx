"use client";

import { IconBadge } from "@/shared/ui/icon-badge";

import { enter } from "@/shared/ui/motion/enter";

import { motion } from "motion/react";
import { TreeLines } from "@/shared/ui/creative/tree-lines";
import { Icon } from "@/shared/ui/icon";

type Source = { icon: string; title: string };
type Split = { name: string; hint: string; share: number };

// Block colours, in the order the splits are given.
const tones = [
  "bg-accent-fill text-accent-foreground",
  "bg-highlight text-neutral-950",
  "bg-primary text-primary-foreground",
  "bg-muted",
];

/** Where information enters, and how it is then kept apart. */
export function StudySources({ sources, splits }: { sources: Source[]; splits: Split[] }) {
  return (
    <figure>
      <ul className="grid grid-cols-3 gap-3 sm:gap-6">
        {sources.map((source, index) => (
          <motion.li
            key={source.title}
            className="flex flex-col items-center gap-3 text-center"
            {...enter({ y: -40 }, { delay: index * 0.15, type: "spring" })}
          >
            <IconBadge tone="card" className="size-20 surface-lift sm:size-28">
              <Icon name={source.icon} className="size-9 sm:size-12" />
            </IconBadge>
            <span className="display sm:text-lg">{source.title}</span>
          </motion.li>
        ))}
      </ul>
      {/* The connector upside down: the sources gather into one dataset. */}
      <div className="-scale-y-100">
        <TreeLines count={sources.length} active={null} />
      </div>
      <p className="mx-auto my-4 w-fit rounded-full bg-card px-8 py-3 text-xl display surface lg:mt-0">
        Study dataset
      </p>
      <div className="flex gap-1.5">
        {splits.map((split, index) => (
          <motion.p
            key={split.name}
            style={{ flex: split.share }}
            className={`${tones[index % tones.length]} min-w-0 origin-left rounded-2xl py-5 text-center`}
            {...enter({ x: -30 }, { delay: 0.3 + index * 0.2 })}
          >
            <span className="block text-sm display sm:text-xl">{split.name}</span>
            <span className="hidden text-sm sm:block">{split.hint}</span>
          </motion.p>
        ))}
      </div>
      <figcaption className="mt-4 text-center text-sm text-muted-foreground">
        Planned sources and split. Block sizes are illustrative.
      </figcaption>
    </figure>
  );
}
