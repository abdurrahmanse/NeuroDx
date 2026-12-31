import { AnimatePresence, motion, stagger } from "motion/react";
import Link from "next/link";
import { cn } from "@/shared/lib/cn";
import { ArrowRight } from "@/shared/ui/arrows";
import { Button } from "@/shared/ui/button";
import { Icon } from "@/shared/ui/icon";
import type { Proposal } from "../domain/proposal.schema";

/** The words side: question, model outline and stage, arriving one after another. */
export function ShowcaseDetails({ study, stages }: { study: Proposal; stages: string[] }) {
  const { visual } = study;
  const flow = [
    { icon: "file", label: visual.inputs[0]?.title },
    { icon: "vision", label: visual.engine },
    { icon: "route", label: visual.reasoner },
    { icon: "check", label: visual.output },
  ];
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={study.id}
        className="flex flex-col gap-6 p-7 sm:p-10"
        initial="out"
        animate="in"
        exit="out"
        variants={{ in: { transition: { delayChildren: stagger(0.08) } }, out: {} }}
      >
        {[
          <ul key="tags" className="flex flex-wrap gap-2">
            {study.tags.map((tag) => (
              <li key={tag} className="rounded-full bg-accent-soft px-3 py-1 text-sm text-accent">
                {tag}
              </li>
            ))}
          </ul>,
          <h3 key="title" className="text-2xl display sm:text-3xl">
            {study.title}
          </h3>,
          <p key="summary" className="text-lg text-muted-foreground">
            {study.summary}
          </p>,
          <ol key="flow" aria-label="Planned model" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {flow.map(({ icon, label }, index) => (
              <li key={label} className="relative rounded-2xl bg-muted p-3 text-center text-sm">
                <motion.span
                  aria-hidden
                  className="absolute inset-x-3 top-0 h-1 rounded-full bg-accent"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5 + index * 0.35, duration: 0.35 }}
                />
                <Icon name={icon} className="mx-auto mb-2 size-6 text-accent" />
                {label}
              </li>
            ))}
          </ol>,
          <div key="stage" className="mt-auto flex flex-wrap items-center justify-between gap-4">
            <p className="flex items-center gap-2 text-sm">
              {stages.map((stage, step) => (
                <span
                  key={stage}
                  title={stage}
                  className={cn("h-2 rounded-full", step <= study.stage ? "w-8 bg-accent" : "w-4 bg-muted")}
                />
              ))}
              Stage: {stages[study.stage]}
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
  );
}
