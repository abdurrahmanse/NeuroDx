"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { purposeContent } from "@/content/home";
import { cn } from "@/shared/lib/cn";
import { ArrowPill } from "@/shared/ui/arrow-pill";
import { Icon } from "@/shared/ui/icon";
import { useRotation } from "@/shared/ui/sliders/use-rotation";

/** What, why and how to ask: one large stage that slides between the three. */
export function PurposeSlider() {
  const { ref, active, setActive, playing, hold, delay } = useRotation(purposeContent.length);
  const item = purposeContent[active];

  return (
    <div ref={ref} {...hold} className="grid gap-4 lg:grid-cols-[1fr_2fr]">
      <div className="grid gap-3">
        {purposeContent.map((entry, index) => (
          <button
            key={entry.title}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className={cn(
              "fx-bloom flex items-center gap-4 rounded-2xl bg-card p-5 text-left transition",
              index === active ? "surface-lift lg:translate-x-3" : "text-muted-foreground",
            )}
          >
            <Icon name={entry.icon} className="size-6 shrink-0 text-accent" />
            <span className="text-xl display">{entry.title}</span>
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
      <div className="relative isolate min-h-80 overflow-hidden rounded-3xl bg-accent-fill text-accent-foreground surface-lift">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={item.title}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-40%", opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full min-h-80 flex-col justify-between gap-8 p-8 sm:p-12"
          >
            <span aria-hidden className="absolute -right-8 -bottom-10 -z-10 rotate-12 opacity-15">
              <Icon name={item.icon} className="size-72" />
            </span>
            <span aria-hidden className="text-7xl display opacity-40">
              0{active + 1}
            </span>
            <p className="max-w-xl text-2xl sm:text-3xl">{item.text}</p>
            <Link href={item.href} className="group self-start rounded-full bg-card">
              <ArrowPill>{item.action}</ArrowPill>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
