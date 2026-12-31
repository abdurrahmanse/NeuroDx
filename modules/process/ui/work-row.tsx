"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Icon } from "@/shared/ui/icon";
import { IconBadge } from "@/shared/ui/icon-badge";
import { enter } from "@/shared/ui/motion/enter";
import type { Stage } from "../domain/stage.schema";

type Props = { stage: Stage; you: string; we: string; rule: string };

/** One stage: the two sides slide in and meet at its icon. */
export function WorkRow({ stage, you, we, rule }: Props) {
  return (
    <li className="relative grid grid-cols-1 gap-3 pl-20 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-8 lg:pl-0">
      <motion.div
        {...enter({ x: -50 }, {})}
        className="space-y-1 rounded-2xl bg-card p-5 surface lg:text-right"
      >
        <p className="label text-muted-foreground">You</p>
        <p>{you}</p>
      </motion.div>
      <Link
        href={`/process/${stage.id}`}
        aria-label={stage.title}
        className="absolute top-0 left-0 rounded-full ring-8 ring-background lg:static"
      >
        <IconBadge className="size-15">
          <Icon name={stage.id} className="size-6" />
        </IconBadge>
      </Link>
      <motion.div {...enter({ x: 50 }, {})} className="space-y-1 rounded-2xl bg-card p-5 surface-lift">
        <p className="label text-accent">We · {stage.title}</p>
        <p>{we}</p>
        <p className="flex items-start gap-2 pt-2 text-sm text-muted-foreground">
          <Icon name="shield" className="mt-1 size-3.5 shrink-0 text-accent" />
          {rule}
        </p>
      </motion.div>
    </li>
  );
}
