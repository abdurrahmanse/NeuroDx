"use client";

import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "@/shared/ui/icon";
import { SliderControls } from "@/shared/ui/media/slider-controls";
import { Progress } from "@/shared/ui/sliders/progress";
import { useRotation } from "@/shared/ui/sliders/use-rotation";

type Props = { activities: readonly string[]; icon: string };

/** The activities as large cards that slide past; the others wait to the side. */
export function ActivitySlider({ activities, icon }: Props) {
  const count = activities.length;
  const { ref, active, setActive, playing, hold, delay } = useRotation(count, 5000);
  const move = (step: number) => setActive((active + step + count) % count);

  return (
    <div ref={ref} {...hold} className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-4">
        <div className="relative min-h-80 overflow-hidden rounded-3xl bg-card surface-lift">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={active}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => Math.abs(info.offset.x) > 70 && move(info.offset.x < 0 ? 1 : -1)}
              initial={{ x: "100%", rotate: 4 }}
              animate={{ x: 0, rotate: 0 }}
              exit={{ x: "-100%", rotate: -4 }}
              transition={{ type: "spring", stiffness: 200, damping: 28 }}
              className="flex min-h-80 cursor-grab flex-col justify-between gap-10 p-8 active:cursor-grabbing sm:p-12"
            >
              <div className="flex items-start justify-between">
                <span aria-hidden className="text-8xl display text-accent/25">
                  0{active + 1}
                </span>
                <Icon name={icon} className="size-14 text-accent" />
              </div>
              <p className="text-3xl display sm:text-4xl">{activities[active]}</p>
            </motion.div>
          </AnimatePresence>
          <Progress key={active} delay={delay} playing={playing} />
        </div>
        <SliderControls index={active} count={count} previous={() => move(-1)} next={() => move(1)} />
      </div>
      <ol className="grid content-start gap-3">
        {activities.map((activity, index) => (
          <li key={activity}>
            <button
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className={cn(
                "fx-bloom flex w-full items-center gap-4 rounded-2xl bg-card p-5 text-left transition",
                index === active ? "translate-x-2 surface-lift" : "text-muted-foreground surface-sm",
              )}
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                {index + 1}
              </span>
              {activity}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
