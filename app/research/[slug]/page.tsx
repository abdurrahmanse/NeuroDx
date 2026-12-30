import { notFound } from "next/navigation";
import { DomainDetail, RelatedSlider } from "@/modules/research";
import { getArea, getAreas } from "@/modules/research/server";
import { PageHeader } from "@/shared/layout/page-header";
import { pageMetadata } from "@/shared/lib/seo";
import { Section } from "@/shared/ui/section";

export async function generateStaticParams() {
  return (await getAreas()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/research/[slug]">) {
  const area = await getArea((await params).slug);
  return area ? pageMetadata(area.title, area.summary, `/research/${area.slug}`) : {};
}

export default async function ResearchAreaPage({ params }: PageProps<"/research/[slug]">) {
  const area = await getArea((await params).slug);
  if (!area) notFound();
  const others = (await getAreas()).filter((a) => a.slug !== area.slug);
  const related = [
    ...others.filter((a) => a.category === area.category),
    ...others.filter((a) => a.category !== area.category),
  ];

  return (
    <>
      <PageHeader eyebrow={area.category} title={area.title} description={area.summary} image={area.image} />
      <DomainDetail area={area} />
      <Section eyebrow="Keep exploring" title="Related fields">
        <RelatedSlider areas={related.slice(0, 8)} />
      </Section>
    </>
  );
}
