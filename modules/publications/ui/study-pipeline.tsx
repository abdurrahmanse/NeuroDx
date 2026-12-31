"use client";

import { motion } from "motion/react";
import { Icon } from "@/shared/ui/icon";

type Props = {
  inputs: { icon: string; title: string }[];
  engine: string;
  signals: string[];
  reasoner: string;
  output: string;
};

function Wire() {
  return (
    <span
      aria-hidden
      className="relative mx-auto block h-10 w-1 overflow-hidden rounded-full bg-accent/25 lg:h-1 lg:w-full"
    >
      <motion.span
        className="absolute inset-0 rounded-full bg-accent"
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      />
    </span>
  );
}

function Stage({ title, children, delay }: { title: string; children: React.ReactNode; delay: number }) {
  return (
    <motion.div
      className="space-y-3 rounded-3xl bg-card p-5 text-center surface"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, type: "spring" }}
    >
      <p className="label text-accent">{title}</p>
      {children}
    </motion.div>
  );
}

/** The model as a diagram: what goes in, what is read, how it is reasoned, what comes out. */
export function StudyPipeline({ inputs, engine, signals, reasoner, output }: Props) {
  return (
    <figure className="space-y-4">
      <div className="grid items-center gap-2 lg:grid-cols-[1fr_3rem_1.2fr_3rem_1fr_3rem_1fr]">
        <Stage title="Input" delay={0}>
          {inputs.map((input) => (
            <p key={input.title} className="flex items-center gap-3 rounded-2xl bg-muted p-3 text-left">
              <Icon name={input.icon} className="size-6 shrink-0 text-accent" />
              {input.title}
            </p>
          ))}
        </Stage>
        <Wire />
        <Stage title={engine} delay={0.2}>
          <ul className="grid grid-cols-2 gap-2">
            {signals.map((signal) => (
              <li key={signal} className="rounded-xl bg-accent-soft p-3 text-sm">
                {signal}
              </li>
            ))}
          </ul>
        </Stage>
        <Wire />
        <Stage title="Reasoning" delay={0.4}>
          <Icon name="route" className="mx-auto size-10 text-accent" />
          <p>{reasoner}</p>
        </Stage>
        <Wire />
        <Stage title="Output" delay={0.6}>
          <Icon name="check" className="mx-auto size-10 text-accent" />
          <p>{output}</p>
        </Stage>
      </div>
      <figcaption className="text-center text-sm text-muted-foreground">
        Figure: the planned model. Signals shown are examples.
      </figcaption>
    </figure>
  );
}
