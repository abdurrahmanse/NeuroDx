"use client";

import { useResourceList } from "@/shared/api/use-resource";
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import { filterPublications } from "../domain/filter-publications";
import type { Publication } from "../domain/publication.schema";
import { publicationApi } from "../api/publication.api";

const none: Publication[] = [];

/** The publication list with its filters kept in the address bar. */
export function usePublicationFilters() {
  // Filled by the server's prefetch; refreshed from the backend when there is one.
  const { data = none } = useResourceList(publicationApi);
  const [filters, setFilters] = useQueryStates({
    q: parseAsString.withDefault(""),
    topic: parseAsString.withDefault(""),
    year: parseAsInteger,
  });
  const results = filterPublications(data, { query: filters.q, topic: filters.topic, year: filters.year });
  const topics = [...new Set(data.flatMap((p) => p.topics))].sort();
  const years = [...new Set(data.flatMap((p) => p.year ?? []))].sort((a, b) => b - a);
  return { all: data, results, topics, years, filters, setFilters };
}
