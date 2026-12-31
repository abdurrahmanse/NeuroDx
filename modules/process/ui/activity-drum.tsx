"use client";

import { Watermark } from "@/shared/ui/watermark";
import { motion } from "motion/react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "@/shared/ui/icon";
import { useRotation } from "@/shared/ui/sliders/use-rotation";

type Props = { activities: readonly string[]; icon: string };

/** The activities on a turning drum: one faces you, its neighbours roll away. */
export function ActivityDrum({ activities, icon }: Props) {
  const count = activities.length;
  const { ref, active, setActive, hold } = useRotation(count, 3500);

  /** Steps from the front, taking the short way round. */
  const offset = (index: number) => {
    const ahead = (index - active + count) % count;
    return ahead > count / 2 ? ahead - count : ahead;
  };

  return (
    <div ref={ref} {...hold} className="relative mx-auto h-96 max-w-3xl [perspective:1000px]">
      <ul className="absolute inset-0 [transform-style:preserve-3d]">
        {activities.map((activity, index) => {
          const step = offset(index);
          const front = step === 0;
          return (
            <motion.li
              key={activity}
              className="absolute inset-x-0 top-1/2 -mt-16 h-32"
              initial={false}
              animate={{
                y: step * 130,
                rotateX: step * -42,
                scale: front ? 1 : 0.86,
                opacity: Math.abs(step) > 1 ? 0 : front ? 1 : 0.55,
              }}
              transition={{ type: "spring", stiffness: 140, damping: 20 }}
              style={{ zIndex: front ? 1 : 0 }}
            >
              <button
                type="button"
                aria-pressed={front}
                onClick={() => setActive(index)}
                className={cn(
                  "flex size-full items-center gap-5 rounded-3xl px-6 text-left sm:px-10",
                  front ? "bg-accent-fill text-accent-foreground surface-lift" : "bg-card surface",
                )}
              >
                <Watermark mark={`0${index + 1}`} className="text-5xl display opacity-50" />
                <span className="flex-1 text-xl display sm:text-2xl">{activity}</span>
                <Icon name={icon} className="size-9 shrink-0 max-sm:hidden" />
              </button>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
