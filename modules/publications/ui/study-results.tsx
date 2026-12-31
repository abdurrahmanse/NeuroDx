"use client";

import { motion } from "motion/react";
import type { Result } from "@/content/proposals";
import { StudyRadar } from "./study-radar";

type Props = { results: Result[]; metrics: { name: string }[]; comparisons: string[] };

const hatched = "bg-[repeating-linear-gradient(45deg,var(--accent-soft)_0_8px,transparent_8px_16px)]";

/** Empty figures show what will be reported; real numbers replace them when they exist. */
export function StudyResults({ results, metrics, comparisons }: Props) {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <figure className="rounded-3xl bg-card p-6 surface">
          <figcaption className="mb-5 label text-accent">Model comparison</figcaption>
          <ul className="space-y-4">
            {(results.length ? results.map((r) => r.metric) : comparisons).map((name, index) => {
              const value = results[index]?.value;
              return (
                <li key={name} className="grid grid-cols-[8rem_1fr_4.5rem] items-center gap-3 text-sm">
                  <span>{name}</span>
                  <span className="h-8 overflow-hidden rounded-lg bg-muted">
                    <motion.span
                      className={`block h-full rounded-lg ${value === undefined ? hatched : "bg-accent"}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${value ?? 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: index * 0.12 }}
                    />
                  </span>
                  <span className="text-right text-muted-foreground tabular-nums">
                    {value === undefined ? "Pending" : `${value}%`}
                  </span>
                </li>
              );
            })}
          </ul>
        </figure>
        <figure className="rounded-3xl bg-card p-6 surface">
          <figcaption className="mb-5 label text-accent">Where errors will be counted</figcaption>
          <div className="grid grid-cols-2 gap-2 text-center text-sm">
            {["Correctly flagged", "Missed cases", "False alarms", "Correctly cleared"].map((cell, index) => (
              <motion.p
                key={cell}
                className={`flex aspect-[4/3] items-center justify-center rounded-2xl p-3 ${hatched}`}
                initial={{ opacity: 0, rotateY: 90 }}
                whileInView={{ opacity: 1, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                {cell}
              </motion.p>
            ))}
          </div>
        </figure>
      </div>
      <figure className="rounded-3xl bg-card p-6 surface">
        <figcaption className="label text-accent">Measures</figcaption>
        <StudyRadar names={metrics.map((m) => m.name)} values={results.map((r) => r.value)} />
      </figure>
      {results.length === 0 && (
        <p className="text-center text-sm text-muted-foreground">
          No results yet: the charts fill in as experiments finish.
        </p>
      )}
    </div>
  );
}
