"use client";

import { motion } from "motion/react";

/** Each word rises from behind a mask, like type being set. */
export function TextReveal({ text, delay = 0 }: { text: string; delay?: number }) {
  return text.split(" ").map((word, index) => (
    <span
      key={`${word}-${index}`}
      className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom"
    >
      <motion.span
        data-reveal
        className="inline-block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, delay: delay + index * 0.06, ease: [0.76, 0, 0.24, 1] }}
      >
        {word}
      </motion.span>
    </span>
  ));
}
