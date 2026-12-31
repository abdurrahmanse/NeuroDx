"use client";

import { useState } from "react";
import type { ResearchArea } from "../domain/research-area.schema";

export const ALL = "All";

/** Which fields are showing, by category and search text. */
export function useAreaFilters(areas: ResearchArea[]) {
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState("");
  const categories = [ALL, ...new Set(areas.map((a) => a.category))];
  const needle = query.trim().toLowerCase();
  const visible = areas.filter(
    (a) =>
      (category === ALL || a.category === category) &&
      (!needle || [a.title, a.summary, ...a.methods, ...a.data].join(" ").toLowerCase().includes(needle)),
  );
  return { category, setCategory, query, setQuery, categories, visible };
}
