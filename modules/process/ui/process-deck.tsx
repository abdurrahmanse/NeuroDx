"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { roman } from "@/shared/lib/roman";
import { ParallaxImage } from "@/shared/ui/media/parallax-image";
import type { Stage } from "../domain/stage.schema";
import { StageIcon } from "./stage-icon";

const photos = ["research", "language", "security", "hero3", "hero2", "education"];

function DeckCard({
  stage,
  index,
  total,
  progress,
}: {
  stage: Stage;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Cards underneath shrink as later ones arrive.
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.035]);
  return (
    <li className="sticky" style={{ top: `${6 + index * 1.1}rem` }}>
      <motion.article
        style={{ scale }}
        className="grid origin-top overflow-hidden rounded-3xl border bg-card shadow-2xl shadow-black/10 md:min-h-[26rem] md:grid-cols-2"
      >
        <div className="flex flex-col justify-between gap-8 p-8 sm:p-12">
          <header className="flex items-center justify-between">
            <span className="display text-6xl text-accent italic">{roman(index)}</span>
            <StageIcon id={stage.id} className="size-7 text-muted-foreground" />
          </header>
          <div>
            <h3 className="display text-3xl sm:text-4xl">{stage.title}</h3>
            <p className="mt-3 text-muted-foreground">{stage.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {stage.activities.map((activity) => (
                <li key={activity} className="rounded-full border px-4 py-1.5 text-sm">
                  {activity}
                </li>
              ))}
            </ul>
          </div>
          <p className="label">Output → {stage.output}</p>
        </div>
        <ParallaxImage
          image={photos[index % photos.length]}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="min-h-52"
        />
      </motion.article>
    </li>
  );
}

/** The process as a deck: each stage slides over the one before. */
export function ProcessDeck({ stages }: { stages: Stage[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <ol ref={ref} className="space-y-[12vh] pb-[6vh]">
      {stages.map((stage, index) => (
        <DeckCard
          key={stage.id}
          stage={stage}
          index={index}
          total={stages.length}
          progress={scrollYProgress}
        />
      ))}
    </ol>
  );
}
