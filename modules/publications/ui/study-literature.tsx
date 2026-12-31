"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { ArrowUpRight } from "@/shared/ui/arrows";
import { TreeLines } from "@/shared/ui/creative/tree-lines";
import { Icon } from "@/shared/ui/icon";

type Paper = { authors: string; year: number; title: string; venue: string; doi: string; gives: string };

/** Earlier work, each with what it gives us, all flowing into the idea. */
export function StudyLiterature({ papers, idea }: { papers: Paper[]; idea: string }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <figure>
      <ol className="grid gap-4 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
        {papers.map((paper, index) => (
          <motion.li
            key={paper.doi}
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            onPointerEnter={() => setActive(index)}
            onPointerLeave={() => setActive(null)}
          >
            <a
              href={`https://doi.org/${paper.doi}`}
              target="_blank"
              title={paper.title}
              rel="noopener noreferrer"
              className="group fx-sheen relative flex h-full flex-col gap-3 overflow-hidden rounded-3xl bg-card p-5 surface transition hover:-translate-y-2 hover:surface-lift"
            >
              <span className="flex items-center justify-between">
                <span className="gradient-text text-4xl display">{paper.year}</span>
                <ArrowUpRight className="size-4 text-accent transition-transform group-hover:rotate-45" />
              </span>
              <span className="block text-lg display">{paper.gives}</span>
              <span className="mt-auto block text-sm text-muted-foreground">
                {paper.authors} · {paper.venue}
              </span>
            </a>
          </motion.li>
        ))}
      </ol>
      {/* The team's connector, turned upside down so the lines gather instead of spreading. */}
      <div className="-scale-y-100">
        <TreeLines count={papers.length} active={active} />
      </div>
      <p className="mx-auto mt-4 flex max-w-xl items-center gap-4 rounded-3xl bg-accent-fill p-6 text-accent-foreground surface-lift lg:mt-0">
        <Icon name="lightbulb" className="size-9 shrink-0" />
        <span className="text-xl display">{idea}</span>
      </p>
      <figcaption className="mt-4 text-center text-sm text-muted-foreground">
        Related work this idea builds on: a starting reading list, not a completed review.
      </figcaption>
    </figure>
  );
}
