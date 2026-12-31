"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { currentStage, proposals, proposalStages } from "@/content/proposals";
import { studyVisuals } from "@/content/study-visuals";
import { cn } from "@/shared/lib/cn";
import { getMedia } from "@/shared/lib/media";
import { ArrowRight } from "@/shared/ui/arrows";
import { Button } from "@/shared/ui/button";
import { Icon } from "@/shared/ui/icon";
import { useRotation } from "@/shared/ui/sliders/use-rotation";

const ease = [0.22, 1, 0.36, 1] as const;

/** One study on a large stage at a time: picture, question and the shape of its model. */
export function StudyShowcase() {
  const { ref, active, setActive, playing, hold, delay } = useRotation(proposals.length, 7000);
  const study = proposals[active];
  const visual = studyVisuals[study.id];
  const image = getMedia(visual.image);
  const flow = [visual.inputs[0].title, visual.engine, visual.reasoner, visual.output];

  return (
    <div ref={ref} {...hold} className="space-y-4">
      <article className="grid overflow-hidden rounded-[2rem] bg-card surface-lift lg:grid-cols-[1fr_1.15fr]">
        <div className="relative min-h-72 overflow-hidden bg-muted lg:min-h-[36rem]">
          <AnimatePresence initial={false}>
            <motion.div
              key={study.id}
              className="absolute inset-0"
              initial={{ clipPath: "polygon(100% 0, 100% 0, 130% 100%, 130% 100%)", scale: 1.15 }}
              animate={{ clipPath: "polygon(-30% 0, 100% 0, 130% 100%, 0% 100%)", scale: 1 }}
              exit={{ opacity: 0.99 }}
              transition={{ duration: 0.9, ease }}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-linear-to-t from-accent/80 via-accent/10 to-transparent" />
            </motion.div>
          </AnimatePresence>
          <span className="absolute top-5 left-5 rounded-full px-4 py-2 label glass">Not yet published</span>
          <span
            aria-hidden
            className="absolute bottom-2 left-6 text-[9rem] display leading-none text-white/90"
          >
            0{active + 1}
          </span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={study.id}
            className="flex flex-col gap-6 p-7 sm:p-10"
            initial="out"
            animate="in"
            exit="out"
            variants={{ in: { transition: { staggerChildren: 0.08 } }, out: {} }}
          >
            {[
              <ul key="tags" className="flex flex-wrap gap-2">
                {study.tags.map((tag) => (
                  <li key={tag} className="rounded-full bg-accent-soft px-3 py-1 text-sm text-accent">
                    {tag}
                  </li>
                ))}
              </ul>,
              <h3 key="title" className="text-3xl display sm:text-5xl">
                {study.title}
              </h3>,
              <p key="summary" className="text-lg text-muted-foreground">
                {study.summary}
              </p>,
              <ol key="flow" aria-label="Planned model" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {flow.map((part, index) => (
                  <li key={part} className="relative rounded-2xl bg-muted p-3 text-center text-sm">
                    <motion.span
                      aria-hidden
                      className="absolute inset-x-3 top-0 h-1 rounded-full bg-accent"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.5 + index * 0.35, duration: 0.35 }}
                    />
                    <Icon
                      name={["file", "vision", "route", "check"][index]}
                      className="mx-auto mb-2 size-6 text-accent"
                    />
                    {part}
                  </li>
                ))}
              </ol>,
              <div key="stage" className="mt-auto flex flex-wrap items-center justify-between gap-4">
                <p className="flex items-center gap-2 text-sm">
                  {proposalStages.map((stage, step) => (
                    <span
                      key={stage}
                      title={stage}
                      className={cn(
                        "h-2 rounded-full",
                        step <= currentStage ? "w-8 bg-accent" : "w-4 bg-muted",
                      )}
                    />
                  ))}
                  Stage: {proposalStages[currentStage]}
                </p>
                <Button asChild>
                  <Link href={`/publications/${study.id}`}>
                    View details <ArrowRight />
                  </Link>
                </Button>
              </div>,
            ].map((child, index) => (
              <motion.div
                key={index}
                className={index === 4 ? "mt-auto" : undefined}
                variants={{ out: { opacity: 0, x: 40 }, in: { opacity: 1, x: 0 } }}
              >
                {child}
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </article>

      <div className="grid gap-3 sm:grid-cols-3">
        {proposals.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className={cn(
              "fx-bloom flex items-center gap-4 rounded-2xl bg-card p-4 text-left transition",
              index === active ? "surface-lift" : "text-muted-foreground surface-sm hover:-translate-y-1",
            )}
          >
            <span className="relative size-14 shrink-0 overflow-hidden rounded-xl">
              <Image
                src={getMedia(studyVisuals[item.id].image).src}
                alt=""
                fill
                sizes="56px"
                className="object-cover"
              />
            </span>
            <span className="display">{item.title}</span>
            {index === active && (
              <motion.span
                key={`${active}-${playing}`}
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1 origin-left bg-accent"
                initial={{ scaleX: playing ? 0 : 1 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: playing ? delay / 1000 : 0, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
