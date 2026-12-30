"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { SliderControls } from "@/shared/ui/media/slider-controls";
import { useRotation } from "./use-rotation";

type Card = { id: string; content: ReactNode };

/** A stack of cards: the front one is swiped away and goes to the back. */
export function DeckSlider({ cards }: { cards: Card[] }) {
  const { ref, active, setActive, hold } = useRotation(cards.length, 5000);
  const count = cards.length;
  const move = (step: number) => setActive((active + step + count) % count);
  return (
    <div ref={ref} {...hold} className="space-y-10 pr-14">
      <ul className="grid">
        {cards.map((card, index) => {
          const depth = (index - active + count) % count;
          const front = depth === 0;
          return (
            <motion.li
              key={card.id}
              aria-hidden={!front}
              drag={front ? "x" : false}
              whileDrag={{ rotate: -6, scale: 1.02 }}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => Math.abs(info.offset.x) > 80 && move(1)}
              animate={{
                x: Math.min(depth, 3) * 18,
                y: Math.min(depth, 3) * 10,
                rotate: Math.min(depth, 3) * 3,
                scale: 1 - Math.min(depth, 3) * 0.05,
                opacity: depth > 2 ? 0 : 1,
              }}
              transition={{ type: "spring", stiffness: 240, damping: 28 }}
              style={{ zIndex: count - depth }}
              className={cn(
                "col-start-1 row-start-1 rounded-2xl bg-card surface-lift",
                front ? "cursor-grab active:cursor-grabbing" : "pointer-events-none",
              )}
            >
              {card.content}
            </motion.li>
          );
        })}
      </ul>
      <SliderControls index={active} count={count} previous={() => move(-1)} next={() => move(1)} />
    </div>
  );
}
