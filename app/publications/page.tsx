import { Suspense } from "react";
import { pages } from "@/content/pages";
import { PublicationExplorer } from "@/modules/publications";
import { getPublications } from "@/modules/publications/server";
import { PageHeader } from "@/shared/layout/page-header";
import { pageMetadata } from "@/shared/lib/seo";
import { Section } from "@/shared/ui/section";

export const metadata = pageMetadata("Publications", pages.publications.description, "/publications");

export default async function PublicationsPage() {
  const publications = await getPublications();
  return (
    <>
      <PageHeader {...pages.publications} />
      <Section eyebrow="Library" title="Browse the work">
        {/* Filters live in the URL, so this subtree reads search params. */}
        <Suspense fallback={<div className="h-64 animate-pulse bg-muted" />}>
          <PublicationExplorer initialData={publications} />
        </Suspense>
      </Section>
    </>
  );
}
