"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/shared/lib/cn";
import { Input } from "@/shared/ui/input";
import type { ResearchArea } from "../domain/research-area.schema";
import { DomainCard } from "./domain-card";

const ALL = "All";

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
    <div>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Category" className="flex flex-wrap gap-2">
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === category}
              onClick={() => setCategory(name)}
              className={cn(
                "relative rounded-full border px-4 py-2.5 label",
                name === category && "border-primary text-primary-foreground",
              )}
            >
              {name === category && (
                <motion.span
                  layoutId="category-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-primary"
                />
              )}
              {name}
            </button>
          ))}
        </div>
        <Input
          type="search"
          aria-label="Search domains"
          placeholder="Search a field, method or data type…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="rounded-full lg:max-w-xs"
        />
      </div>
      <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {visible.map((area) => (
            <motion.li
              key={area.slug}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35 }}
            >
              <DomainCard area={area} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      <p className="mt-6 label text-muted-foreground" aria-live="polite">
        {visible.length === 0
          ? "No domain matches. Tell us about yours on the contact page."
          : `${visible.length} of ${areas.length} domains`}
      </p>
    </div>
  );
}
