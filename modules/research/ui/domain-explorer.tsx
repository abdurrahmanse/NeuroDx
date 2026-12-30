"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/shared/lib/cn";
import { EmptyState } from "@/shared/ui/empty-state";
import { Icon } from "@/shared/ui/icon";
import { Input } from "@/shared/ui/input";
import type { ResearchArea } from "../domain/research-area.schema";
import { DomainCard } from "./domain-card";

const ALL = "All";

/** Lets the last card take up the rest of its row, so no row ends with a gap. */
const closing = (count: number) => ["", "lg:col-span-3", "lg:col-span-2"][count % 3];
const VARIANTS = ["cover", "poster", "brief"] as const;

/** Filter by category or search; cards rearrange themselves. */
export function DomainExplorer({ areas }: { areas: ResearchArea[] }) {
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState("");
  const categories = [ALL, ...new Set(areas.map((a) => a.category))];
  const needle = query.trim().toLowerCase();
  const visible = areas.filter(
    (a) =>
      (category === ALL || a.category === category) &&
      (!needle || [a.title, a.summary, ...a.methods, ...a.data].join(" ").toLowerCase().includes(needle)),
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Category" className="flex flex-wrap gap-1 rounded-xl bg-muted p-1">
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === category}
              onClick={() => setCategory(name)}
              className={cn(
                "relative isolate rounded-lg px-3 py-2 text-sm font-medium",
                name !== category && "text-muted-foreground hover:text-foreground",
              )}
            >
              {name === category && (
                <motion.span
                  layoutId="category-pill"
                  className="absolute inset-0 -z-10 rounded-lg bg-card surface"
                />
              )}
              <Icon name={name} className="mr-2 inline size-3.5" />
              {name}
            </button>
          ))}
        </div>
        <div className="relative lg:w-72">
          <Icon name="search" className="absolute top-3.5 left-3.5 size-4 text-muted-foreground" />
          <Input
            type="search"
            aria-label="Search domains"
            placeholder="Search field or method"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>
      <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((area, index) => (
            <motion.li
              key={area.slug}
              className={index === visible.length - 1 ? closing(visible.length) : undefined}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <DomainCard area={area} variant={VARIANTS[index % VARIANTS.length]} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {visible.length === 0 && (
        <EmptyState title="No field matches">Tell us about yours on the contact page.</EmptyState>
      )}
    </div>
  );
}
