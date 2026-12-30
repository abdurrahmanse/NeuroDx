import type { Key, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Reveal } from "./motion/reveal";

type CardGridProps<T> = {
  items: readonly T[];
  getKey: (item: T) => Key;
  renderItem: (item: T, index: number) => ReactNode;
  columns?: 2 | 3;
};

/** Responsive, staggered grid shared by research areas, team and principles. */
export function CardGrid<T>({ items, getKey, renderItem, columns = 2 }: CardGridProps<T>) {
  return (
    <ul className={cn("grid gap-x-5 gap-y-8 sm:grid-cols-2", columns === 3 && "lg:grid-cols-3")}>
      {items.map((item, index) => (
        <li key={getKey(item)}>
          <Reveal delay={(index % columns) * 0.08} className="h-full">
            {renderItem(item, index)}
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
