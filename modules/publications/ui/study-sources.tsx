"use client";

import { motion } from "motion/react";
import { TreeLines } from "@/shared/ui/creative/tree-lines";
import { Icon } from "@/shared/ui/icon";

type Source = { icon: string; title: string };

const splits = [
  { name: "Train", hint: "learn", width: "flex-[5]", tone: "bg-accent-fill text-accent-foreground" },
  { name: "Tune", hint: "choose", width: "flex-[2]", tone: "bg-highlight text-neutral-950" },
  { name: "Test", hint: "judge", width: "flex-[2]", tone: "bg-primary text-primary-foreground" },
  { name: "Unseen", hint: "challenge", width: "flex-[2]", tone: "bg-muted" },
];

/** Where information enters, and how it is then kept apart. */
export function StudySources({ sources }: { sources: Source[] }) {
  return (
    <figure>
      <ul className="grid grid-cols-3 gap-3 sm:gap-6">
        {sources.map((source, index) => (
          <motion.li
            key={source.title}
            className="flex flex-col items-center gap-3 text-center"
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, type: "spring" }}
          >
            <span className="flex size-20 items-center justify-center rounded-full bg-card text-accent surface-lift sm:size-28">
              <Icon name={source.icon} className="size-9 sm:size-12" />
            </span>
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
            className={`${split.width} ${split.tone} min-w-0 origin-left rounded-2xl py-5 text-center`}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + index * 0.2 }}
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
