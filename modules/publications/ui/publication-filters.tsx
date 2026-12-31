"use client";

import { Input } from "@/shared/ui/input";
import type { usePublicationFilters } from "../hooks/use-publication-filters";

type Props = Pick<ReturnType<typeof usePublicationFilters>, "filters" | "setFilters" | "topics" | "years">;

const select = "h-11 rounded-lg bg-muted px-3 text-sm";

export function PublicationFilters({ filters, setFilters, topics, years }: Props) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Input
        type="search"
        aria-label="Search publications"
        placeholder="Search title, author, venue…"
        value={filters.q}
        onChange={(e) => void setFilters({ q: e.target.value || null })}
      />
      <select
        aria-label="Topic"
        className={select}
        value={filters.topic}
        onChange={(e) => void setFilters({ topic: e.target.value || null })}
      >
        <option value="">All topics</option>
        {topics.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      <select
        aria-label="Year"
        className={select}
        value={filters.year ?? ""}
        onChange={(e) => void setFilters({ year: Number(e.target.value) || null })}
      >
        <option value="">All years</option>
        {years.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </div>
  );
}
