import { motion } from "motion/react";

/** Curved connections from the lead to each column, with pulses travelling down them. */
export function TreeLines({ count, active }: { count: number; active: number | null }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      className="hidden h-28 w-full overflow-visible lg:block"
    >
      {Array.from({ length: count }, (_, index) => {
        const x = ((index + 0.5) / count) * 100;
        const path = `M50 0 C50 24 ${x} 16 ${x} 40`;
        const dimmed = active !== null && active !== index;
        return (
          <g key={x} className="transition-opacity duration-300" opacity={dimmed ? 0.25 : 1}>
            <motion.path
              d={path}
              fill="none"
              stroke="var(--accent)"
              strokeWidth={active === index ? 3.5 : 2}
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: index * 0.12 }}
            />
            <path
              d={path}
              fill="none"
              stroke="var(--highlight)"
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray="1 90"
              vectorEffect="non-scaling-stroke"
              className="animate-flow-down motion-reduce:hidden"
            />
          </g>
        );
      })}
    </svg>
  );
}
