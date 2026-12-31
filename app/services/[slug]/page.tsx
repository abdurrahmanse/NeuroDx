import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { createDetailRoute } from "@/shared/lib/detail-route";
import Link from "next/link";
import { toSteps } from "@/modules/process";
import { getStages } from "@/modules/process/server";
import { RelatedServices, ServiceDeliverables, ServiceFit } from "@/modules/services";
import { getServices } from "@/modules/services/server";
import { ArrowRight } from "@/shared/ui/arrows";
import { Button } from "@/shared/ui/button";
import { Orbit } from "@/shared/ui/creative/orbit";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";
import { Stepper } from "@/shared/ui/stepper";

const route = createDetailRoute({
  all: getServices,
  base: "/services",
  slug: (service) => service.id,
  title: (service) => service.title,
  description: (service) => service.summary,
  icon: (service) => service.id,
});

export const { generateStaticParams, generateMetadata } = route;

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { item: service, items: services } = await route.load(props);
  const stages = await getStages();
  return (
    <>
      <PageHero
        trail={<Breadcrumbs trail={[{ label: "Services", href: "/services" }]} current={service.title} />}
        eyebrow="Service"
        title={service.title}
        description={service.summary}
        actions={
          <Button asChild>
            <Link href={`/contact?service=${service.id}`}>
              Request this <ArrowRight />
            </Link>
          </Button>
        }
        aside={<Orbit icon={service.id} labels={service.deliverables} />}
      />
      <Section eyebrow="Overview" title="Is this for you?" description={service.overview}>
        <ServiceFit service={service} />
      </Section>
      <Section tone="blush" eyebrow="Handover" title="What you receive">
        <ServiceDeliverables items={service.deliverables} />
      </Section>
      <Section tone="sand" eyebrow="Stages involved" title="How we get there">
        <Stepper steps={toSteps(stages.filter((stage) => service.stages.includes(stage.id)))} />
      </Section>
      <Section eyebrow="Also available" title="Other services">
        <RelatedServices services={services.filter((s) => s.id !== service.id)} />
      </Section>
    </>
  );
}
