"use client";

import { useQuery } from "@tanstack/react-query";
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import { fetchPublications } from "../api/publications.client";
import { filterPublications } from "../domain/filter-publications";
import type { Publication } from "../domain/publication.schema";

export function usePublications(initialData: Publication[]) {
  const { data } = useQuery({ queryKey: ["publications"], queryFn: fetchPublications, initialData });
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
