import { PageGuide } from "@/shared/ui/page-guide";
import { HydrationBoundary } from "@tanstack/react-query";
import { Suspense } from "react";
import { contentMetadata, getContent } from "@/modules/content/server";
import { StudyShowcase, PublicationExplorer } from "@/modules/publications";
import { getProposals, getPublications, getPublicationsState } from "@/modules/publications/server";
import { fillFacts } from "@/shared/lib/fill-facts";
import { FactList } from "@/shared/ui/sections/fact-list";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

export const generateMetadata = contentMetadata("publications", "/publications");

export default async function PublicationsPage() {
  const [{ publications: page }, publications, state, proposals, { stages }, guides] = await Promise.all([
    getContent("pages"),
    getPublications(),
    getPublicationsState(),
    getProposals(),
    getContent("study"),
    getContent("guides"),
  ]);
  return (
    <>
      <PageHero
        {...page}
        guide={<PageGuide {...guides.publications} />}
        aside={
          <FactList
            facts={fillFacts((!publications.length && page.emptyFacts) || page.facts, {
              proposals: proposals.length,
              publications: publications.length,
            })}
          />
        }
      />
      <Section eyebrow="In progress" title="Research proposals">
        <StudyShowcase proposals={proposals} stages={stages} />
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
