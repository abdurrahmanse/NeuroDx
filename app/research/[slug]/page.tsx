import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { createDetailRoute } from "@/shared/lib/detail-route";
import { FaArrowRight as ArrowRight } from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";
import { Pager } from "@/shared/ui/creative/pager";
import { DomainOverview, RelatedDomains } from "@/modules/research";
import { getAreas } from "@/modules/research/server";
import { getMedia } from "@/shared/lib/media";
import { Button } from "@/shared/ui/button";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

const route = createDetailRoute({
  all: getAreas,
  base: "/research",
  slug: (area) => area.slug,
  title: (area) => area.title,
  description: (area) => area.summary,
  icon: (area) => area.slug,
});

export const { generateStaticParams, generateMetadata } = route;

export default async function ResearchAreaPage(props: PageProps<"/research/[slug]">) {
  const { item: area, items, previous, next } = await route.load(props);
  const others = items.filter((a) => a.slug !== area.slug);
  const related = [
    ...others.filter((a) => a.category === area.category),
    ...others.filter((a) => a.category !== area.category),
  ];
  const image = getMedia(area.image);
  return (
    <>
      <PageHero
        trail={<Breadcrumbs trail={[{ label: "Research", href: "/research" }]} current={area.title} />}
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
      <Pager previous={previous} next={next} />
    </>
  );
}
