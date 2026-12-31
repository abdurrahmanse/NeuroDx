import { motion } from "motion/react";
import type { ReactNode } from "react";

type Props = { count: number; active: number; children: (index: number) => ReactNode; label: string };

/** Stops joined by a line that fills up to the current one. */
export function StepRail({ count, active, children, label }: Props) {
  const inset = `${50 / count}%`;
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute top-4 h-1 rounded-full bg-border sm:top-6"
        style={{ insetInline: inset }}
      >
        <motion.div
          className="h-full origin-left rounded-full bg-accent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: count > 1 ? active / (count - 1) : 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <ol aria-label={label} className="relative flex">
        {Array.from({ length: count }, (_, index) => (
          <li key={index} className="flex-1">
            {children(index)}
          </li>
        ))}
      </ol>
    </div>
  );
}
