import { notFound } from "next/navigation";
import Link from "next/link";
import { getStages } from "@/modules/process/server";
import { getServices } from "@/modules/services/server";
import { getMedia } from "@/shared/lib/media";
import { pageMetadata } from "@/shared/lib/seo";
import { ArrowRight } from "@/shared/ui/arrows";
import { Button } from "@/shared/ui/button";
import { Orbit } from "@/shared/ui/creative/orbit";
import { Tilt } from "@/shared/ui/creative/tilt";
import { Icon } from "@/shared/ui/icon";
import { Panel } from "@/shared/ui/panel";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";
import { ExpandSlider } from "@/shared/ui/sliders/expand-slider";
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
  const involved = stages.filter((stage) => service.stages.includes(stage.id));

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
      <Section eyebrow="Handover" title="What you receive">
        <ul className="grid gap-5 md:grid-cols-3">
          {service.deliverables.map((item, index) => (
            <li key={item}>
              <Tilt className="h-full">
                <Panel className="flex h-full min-h-56 flex-col justify-between p-7">
                  <span aria-hidden className="text-7xl display text-accent/20">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="flex items-center gap-3 text-xl display">
                    <Icon name="check" className="size-5 text-accent" />
                    {item}
                  </p>
                </Panel>
              </Tilt>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="sand" eyebrow="Stages involved" title="How we get there">
        <Stepper
          steps={involved.map((s) => ({
            id: s.id,
            href: `/process/${s.id}`,
            title: s.title,
            text: s.summary,
            points: s.activities,
            outcome: s.output,
          }))}
        />
      </Section>
      <Section eyebrow="Also available" title="Other services">
        <ExpandSlider
          items={services
            .filter((s) => s.id !== service.id)
            .map((s) => ({
              id: s.id,
              icon: s.id,
              title: s.title,
              text: s.summary,
              image: getMedia(s.image as Parameters<typeof getMedia>[0]).src,
              href: `/services/${s.id}`,
            }))}
        />
      </Section>
    </>
  );
}
