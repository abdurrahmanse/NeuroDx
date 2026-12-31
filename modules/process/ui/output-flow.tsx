"use client";

import { motion } from "motion/react";
import { Icon } from "@/shared/ui/icon";
import { IconBadge } from "@/shared/ui/icon-badge";
import { enter } from "@/shared/ui/motion/enter";

type Props = { icon: string; inputs: readonly string[]; output: string };

/** What goes in, the work of the stage, and the thing that comes out. */
export function OutputFlow({ icon, inputs, output }: Props) {
  return (
    <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[1fr_auto_auto_auto_1.3fr]">
      <ul className="grid gap-3">
        {inputs.map((input, index) => (
          <motion.li
            key={input}
            {...enter({ x: -40 }, { delay: index * 0.12 })}
            className="flex items-center gap-3 rounded-2xl bg-card p-4 surface"
          >
            <Icon name="tag" className="size-4 text-accent" />
            {input}
          </motion.li>
        ))}
      </ul>
      <FlowLine />
      <IconBadge className="mx-auto size-28 surface-lift">
        <Icon name={icon} className="size-11" />
      </IconBadge>
      <FlowLine />
      <motion.div
        {...enter({ scale: 0.85 }, { delay: 0.35 })}
        className="relative space-y-6 overflow-hidden rounded-3xl bg-card p-8 surface-lift"
      >
        <Icon name="file" className="size-12 text-accent" />
        <p className="text-3xl display">{output}</p>
        <span aria-hidden className="block space-y-2">
          {[100, 82, 58].map((width, index) => (
            <motion.span
              key={width}
              className="block h-2 origin-left rounded-full bg-accent/30"
              style={{ width: `${width}%` }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 + index * 0.2 }}
            />
          ))}
        </span>
      </motion.div>
    </div>
  );
}

/** A dashed line that keeps moving the way the work flows. */
function FlowLine() {
  return (
    <svg aria-hidden viewBox="0 0 80 8" className="mx-auto w-20 max-lg:my-4 max-lg:rotate-90">
      <path
        d="M0 4H80"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="6 7"
        className="stroke-accent motion-safe:animate-flow-down"
      />
    </svg>
  );
}
