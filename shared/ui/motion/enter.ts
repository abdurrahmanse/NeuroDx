import type { Transition } from "motion/react";

type Offset = { x?: number; y?: number; scale?: number; rotateY?: number };

/** Motion props that bring an element in from `from` the first time it is seen. */
export const enter = (from: Offset, transition?: Transition) => ({
  initial: { opacity: 0, ...from },
  whileInView: {
    opacity: 1,
    ...Object.fromEntries(Object.keys(from).map((key) => [key, key === "scale" ? 1 : 0])),
  },
  viewport: { once: true },
  transition,
});
