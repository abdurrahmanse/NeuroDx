"use client";

import { motion } from "motion/react";

/** A point on the chart at `radius`, on the axis for `index`. */
const at = (index: number, count: number, radius: number) => {
  const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
  return [120 + Math.cos(angle) * radius, 100 + Math.sin(angle) * radius] as const;
};

const ring = (count: number, radius: number) =>
  Array.from({ length: count }, (_, i) => at(i, count, radius).join(",")).join(" ");

/** The measures as radar axes, with a sweeping beam until there are values to plot. */
export function StudyRadar({ names, values }: { names: string[]; values: (number | undefined)[] }) {
  const count = names.length;
  const measured = values.every((v) => v !== undefined) && values.length === count;

  return (
    <svg
      viewBox="-55 -5 350 210"
      role="img"
      aria-label={`Measures: ${names.join(", ")}`}
      className="mx-auto w-full max-w-lg"
    >
      {[25, 50, 75].map((radius) => (
        <polygon
          key={radius}
          points={ring(count, radius)}
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.25"
        />
      ))}
      {names.map((name, index) => {
        const [x, y] = at(index, count, 75);
        const [tx, ty] = at(index, count, 88);
        return (
          <g key={name}>
            <line x1="120" y1="100" x2={x} y2={y} stroke="var(--accent)" strokeOpacity="0.25" />
            <circle cx={x} cy={y} r="4" fill="var(--accent)" />
            <text
              x={tx}
              y={ty + 3}
              textAnchor={tx > 130 ? "start" : tx < 110 ? "end" : "middle"}
              fontSize="9"
              fill="var(--foreground)"
            >
              {name}
            </text>
          </g>
        );
      })}
      {measured ? (
        <motion.polygon
          points={values.map((v, i) => at(i, count, (v! / 100) * 75).join(",")).join(" ")}
          fill="var(--accent-soft)"
          stroke="var(--accent)"
          strokeWidth="2"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
        />
      ) : (
        <motion.g
          style={{ originX: "120px", originY: "100px" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        >
          <circle cx="120" cy="100" r="75" fill="none" />
          <path d="M120 100 L120 25 A75 75 0 0 1 173 47 Z" fill="var(--accent)" fillOpacity="0.18" />
        </motion.g>
      )}
    </svg>
  );
}
