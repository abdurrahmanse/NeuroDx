import { HydrationBoundary } from "@tanstack/react-query";
import { Suspense } from "react";
import { pages } from "@/content/pages";
import { proposals } from "@/content/proposals";
import { StudyShowcase, PublicationExplorer } from "@/modules/publications";
import { getPublications, getPublicationsState } from "@/modules/publications/server";
import { pageMetadata } from "@/shared/lib/seo";
import { FactList } from "@/shared/ui/sections/fact-list";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

export const metadata = pageMetadata("Publications", pages.publications.description, "/publications");

export default async function PublicationsPage() {
  const [publications, state] = await Promise.all([getPublications(), getPublicationsState()]);
  return (
    <>
      <PageHero
        {...pages.publications}
        aside={
          <FactList
            facts={[
              { icon: "lightbulb", label: "Research proposals", value: String(proposals.length) },
              { icon: "literature", label: "Listed publications", value: String(publications.length) },
              { icon: "export", label: "Export format", value: "BibTeX" },
            ]}
          />
        }
      />
      <Section eyebrow="In progress" title="Research proposals">
        <StudyShowcase />
      </Section>
      <Section tone="sand" eyebrow="Library" title="Published work">
        {/* Filters live in the URL, so this subtree reads search params. */}
        <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-muted" />}>
          <HydrationBoundary state={state}>
            <PublicationExplorer />
          </HydrationBoundary>
        </Suspense>
      </Section>
    </>
  );
}
