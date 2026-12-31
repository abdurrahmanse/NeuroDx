import { neighbours } from "@/shared/lib/neighbours";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStages } from "@/modules/process/server";
import { getServices } from "@/modules/services/server";
import { pageMetadata } from "@/shared/lib/seo";
import { Orbit } from "@/shared/ui/creative/orbit";
import { Pager } from "@/shared/ui/creative/pager";
import { PathTimeline } from "@/shared/ui/creative/path-timeline";
import { Tilt } from "@/shared/ui/creative/tilt";
import { Icon } from "@/shared/ui/icon";
import { Panel } from "@/shared/ui/panel";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

export async function generateStaticParams() {
  return (await getStages()).map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: PageProps<"/process/[slug]">) {
  const { slug } = await params;
  const stage = (await getStages()).find((s) => s.id === slug);
  return stage ? pageMetadata(stage.title, stage.summary, `/process/${stage.id}`) : {};
}

export default async function StagePage({ params }: PageProps<"/process/[slug]">) {
  const { slug } = await params;
  const [stages, services] = await Promise.all([getStages(), getServices()]);
  const index = stages.findIndex((s) => s.id === slug);
  if (index < 0) notFound();
  const stage = stages[index];
  const [previous, next] = neighbours(stages, index).map((item) => ({
    href: `/process/${item.id}`,
    title: item.title,
    icon: item.id,
  }));

  return (
    <>
      <PageHero
        eyebrow={`Stage ${index + 1} of ${stages.length}`}
        title={stage.title}
        description={stage.summary}
        aside={<Orbit icon={stage.id} labels={stage.keywords} />}
      />
      <Section eyebrow="Activities" title="What happens here">
        <PathTimeline items={stage.activities} />
      </Section>
      <Section tone="blush" eyebrow="Result" title="What this stage produces">
        <div className="grid gap-6 lg:grid-cols-2">
          <Tilt>
            <Panel className="flex h-full min-h-72 flex-col justify-between gap-8 p-8">
              <Icon name="file" className="size-12 text-accent" />
              <p className="text-3xl display">{stage.output}</p>
              <span aria-hidden className="space-y-2">
                <span className="block h-2 w-full rounded-full bg-muted" />
                <span className="block h-2 w-4/5 rounded-full bg-muted" />
                <span className="block h-2 w-3/5 animate-pulse rounded-full bg-accent/40" />
              </span>
            </Panel>
          </Tilt>
          <ul className="grid content-start gap-3">
            {services
              .filter((s) => s.stages.includes(stage.id))
              .map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services/${s.id}`}
                    className="group flex items-center gap-4 rounded-2xl bg-card p-5 surface transition-all hover:translate-x-2"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent transition group-hover:rotate-12">
                      <Icon name={s.id} className="size-5" />
                    </span>
                    <span>
                      <span className="block font-semibold">{s.title}</span>
                      <span className="text-sm text-muted-foreground">{s.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </Section>
      <Pager previous={previous} next={next} />
    </>
  );
}
