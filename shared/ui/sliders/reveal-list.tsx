"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/shared/lib/cn";
import { ArrowUpRight } from "@/shared/ui/arrows";
import { Icon } from "@/shared/ui/icon";
import type { ExpandItem } from "./expand-slider";
import { useRotation } from "./use-rotation";

/** Large rows of titles; pointing at one opens its picture from a circle. */
export function RevealList({ items }: { items: ExpandItem[] }) {
  const { ref, active, setActive, hold } = useRotation(items.length, 4000);
  const current = items[active];
  if (!current) return null;
  return (
    <div ref={ref} {...hold} className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
      <ul>
        {items.map((item, index) => (
          <li key={item.id}>
            <Link
              href={item.href}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className={cn(
                "flex items-center gap-5 border-b py-5 transition-all duration-300",
                index === active ? "pl-4 text-foreground" : "text-muted-foreground",
              )}
            >
              <Icon name={item.icon} className="size-6 shrink-0 text-accent" />
              <span className="flex-1 text-xl display sm:text-3xl">{item.title}</span>
              <ArrowUpRight
                className={cn(
                  "size-5 shrink-0 text-accent transition",
                  index !== active && "-rotate-45 opacity-0",
                )}
              />
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative aspect-square overflow-hidden rounded-full bg-muted surface-lift max-lg:hidden">
        <AnimatePresence initial={false}>
          <motion.div
            key={current.id}
            className="absolute inset-0"
            initial={{ clipPath: "circle(0% at 50% 50%)", rotate: -12, scale: 1.2 }}
            animate={{ clipPath: "circle(75% at 50% 50%)", rotate: 0, scale: 1 }}
            exit={{ opacity: 0.99 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={current.image} alt="" fill sizes="32rem" className="object-cover" />
            <p className="absolute inset-x-10 bottom-10 rounded-3xl p-4 text-center text-sm glass">
              {current.text}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
