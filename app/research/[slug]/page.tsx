import { FaArrowRight as ArrowRight } from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Pager } from "@/shared/ui/creative/pager";
import { DomainOverview, RelatedDomains } from "@/modules/research";
import { getArea, getAreas } from "@/modules/research/server";
import { getMedia } from "@/shared/lib/media";
import { pageMetadata } from "@/shared/lib/seo";
import { Button } from "@/shared/ui/button";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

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
  const image = getMedia(area.image);
  const all = await getAreas();
  const index = all.findIndex((a) => a.slug === area.slug);
  const neighbour = (step: number) => {
    const other = all[(index + step + all.length) % all.length];
    return { href: `/research/${other.slug}`, title: other.title, icon: other.slug };
  };

  return (
    <>
      <PageHero
        eyebrow={area.category}
        title={area.title}
        description={area.description}
        actions={
          <Button asChild>
            <Link href={`/contact?domain=${area.slug}`}>
              Discuss a project <ArrowRight />
            </Link>
          </Button>
        }
        aside={
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl surface-lift">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        }
      />
      <Section eyebrow="Overview" title="What research here looks like">
        <DomainOverview area={area} />
      </Section>
      <Section tone="blush" eyebrow="Keep exploring" title="Related fields">
        <RelatedDomains areas={related.slice(0, 5)} />
      </Section>
      <Pager previous={neighbour(-1)} next={neighbour(1)} />
    </>
  );
}
