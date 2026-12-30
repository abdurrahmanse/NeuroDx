import Fuse from "fuse.js";
import type { Publication } from "./publication.schema";

export type Filters = { query: string; topic: string; year: number | null };

export function filterPublications(items: Publication[], { query, topic, year }: Filters) {
  const matched = query.trim()
    ? new Fuse(items, {
        keys: ["title", "authors", "venue", "topics"],
        threshold: 0.35,
        ignoreLocation: true,
      })
        .search(query.trim())
        .map((result) => result.item)
    : items;
  return matched.filter((p) => (!topic || p.topics.includes(topic)) && (!year || p.year === year));
}
