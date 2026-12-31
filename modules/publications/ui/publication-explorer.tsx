"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { EmptyState } from "@/shared/ui/empty-state";
import type { Publication } from "../domain/publication.schema";
import { PublicationFilters } from "./publication-filters";
import { PublicationItem } from "./publication-item";
import { usePublicationFilters } from "../hooks/use-publication-filters";

const YearChart = dynamic(() => import("./year-chart"), { ssr: false });

export function PublicationExplorer({ initialData }: { initialData: Publication[] }) {
  const state = usePublicationFilters(initialData);
  if (state.all.length === 0) {
    return (
      <EmptyState title="No publications listed yet">
        Our papers will appear here as they are released. Meanwhile, see{" "}
        <Link href="/notes" className="text-accent underline">
          our working notes
        </Link>{" "}
        or{" "}
        <Link href="/process" className="text-accent underline">
          how we work
        </Link>
        .
      </EmptyState>
    );
  }
  return (
    <div className="space-y-8">
      <YearChart publications={state.all} />
      <PublicationFilters {...state} />
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {state.results.length} of {state.all.length}
      </p>
      {state.results.length === 0 ? (
        <EmptyState title="Nothing matches these filters" />
      ) : (
        <ul className="">
          {state.results.map((p) => (
            <li key={p.id}>
              <PublicationItem publication={p} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
