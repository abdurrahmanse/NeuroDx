import Link from "next/link";
import { notFound } from "next/navigation";
import { toSteps } from "@/modules/process";
import { getStages } from "@/modules/process/server";
import { RelatedServices, ServiceDeliverables, ServiceFit } from "@/modules/services";
import { getServices } from "@/modules/services/server";
import { pageMetadata } from "@/shared/lib/seo";
import { ArrowRight } from "@/shared/ui/arrows";
import { Button } from "@/shared/ui/button";
import { Orbit } from "@/shared/ui/creative/orbit";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";
import { Stepper } from "@/shared/ui/stepper";

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.id }));
}

async function find(slug: string) {
  return (await getServices()).find((s) => s.id === slug);
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const service = await find((await params).slug);
  return service ? pageMetadata(service.title, service.summary, `/services/${service.id}`) : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = await find((await params).slug);
  if (!service) notFound();
  const [services, stages] = await Promise.all([getServices(), getStages()]);

  return (
    <>
      <PageHero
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
