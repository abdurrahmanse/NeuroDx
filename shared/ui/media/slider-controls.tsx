import { motion } from "motion/react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

type Props = { index: number; count: number; previous: () => void; next: () => void };

const pad = (n: number) => String(n).padStart(2, "0");
const arrow =
  "flex size-10 items-center justify-center rounded-full transition hover:bg-accent-fill hover:text-accent-foreground";

/** One floating control bar for every slider: arrows, position and progress. */
export function SliderControls({ index, count, previous, next }: Props) {
  return (
    <div className="mx-auto flex w-full max-w-sm items-center gap-4 rounded-full bg-card p-1.5 surface">
      <button type="button" aria-label="Previous slide" onClick={previous} className={arrow}>
        <FaArrowLeft />
      </button>
      <span className="text-sm tabular-nums">{pad(index + 1)}</span>
      <span aria-hidden className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
        <motion.span
          className="block h-full origin-left rounded-full bg-accent"
          initial={false}
          animate={{ scaleX: (index + 1) / count }}
        />
      </span>
      <span className="text-sm text-muted-foreground tabular-nums">{pad(count)}</span>
      <button type="button" aria-label="Next slide" onClick={next} className={arrow}>
        <FaArrowRight />
      </button>
    </div>
  );
}
