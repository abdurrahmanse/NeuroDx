"use client";

import { IconBadge } from "@/shared/ui/icon-badge";

import { enter } from "@/shared/ui/motion/enter";

import { motion } from "motion/react";
import type { Content } from "@/modules/content";
import { cn } from "@/shared/lib/cn";
import { Icon } from "@/shared/ui/icon";
import { Panel } from "@/shared/ui/panel";

/** Three horizons on a line that draws itself; each step sits higher than the last. */
export function GoalRoad({ goals }: { goals: Content<"about">["goals"] }) {
  return (
    <div className="relative">
      <motion.span
        aria-hidden
        className="absolute top-8 bottom-8 left-8 w-1 origin-top rounded-full bg-linear-to-b from-accent to-highlight lg:hidden"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      />
      <ol className="relative grid gap-8 lg:grid-cols-3 lg:items-end">
        {goals.map((goal, index) => (
          <motion.li
            key={goal.when}
            className={cn(
              "flex gap-5 lg:flex-col",
              index === 0 && "lg:pt-32",
              index === 1 && "lg:pb-16",
              index === 2 && "lg:pb-32",
            )}
            {...enter({ y: 60 }, { delay: index * 0.25, duration: 0.6 })}
          >
            <IconBadge className="relative size-16 ring-8 ring-background">
              <Icon name={goal.icon} className="size-7" />
            </IconBadge>
            <Panel className="flex-1 space-y-3 p-6">
              <p className="gradient-text text-4xl display">{goal.when}</p>
              <h3 className="text-xl display">{goal.title}</h3>
              <p className="text-muted-foreground">{goal.text}</p>
            </Panel>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
