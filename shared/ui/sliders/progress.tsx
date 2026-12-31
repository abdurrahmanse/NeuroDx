import { motion } from "motion/react";
import { cn } from "@/shared/lib/cn";

type Props = { delay: number; playing?: boolean; className?: string };

/** Time left on the current slide; full and still while rotation is paused. */
export function Progress({ delay, playing = true, className }: Props) {
  return (
    <motion.span
      aria-hidden
      className={cn("absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent", className)}
      initial={{ scaleX: playing ? 0 : 1 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: playing ? delay / 1000 : 0, ease: "linear" }}
    />
  );
}
