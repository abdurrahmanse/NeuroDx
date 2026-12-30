import { motion } from "motion/react";

export function Progress({ delay }: { delay: number }) {
  return (
    <motion.span
      aria-hidden
      className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: delay / 1000, ease: "linear" }}
    />
  );
}
