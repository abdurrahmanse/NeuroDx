import { ActivitySlider, OutputFlow, StageServices, StageTrack } from "@/modules/process";
import { getStages } from "@/modules/process/server";
import { getServices } from "@/modules/services/server";
import { createDetailRoute } from "@/shared/lib/detail-route";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Container } from "@/shared/ui/container";
import { Orbit } from "@/shared/ui/creative/orbit";
import { Pager } from "@/shared/ui/creative/pager";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

const route = createDetailRoute({
  all: getStages,
  base: "/process",
  slug: (stage) => stage.id,
  title: (stage) => stage.title,
  description: (stage) => stage.summary,
  icon: (stage) => stage.id,
});

export const { generateStaticParams, generateMetadata } = route;

export default async function StagePage(props: PageProps<"/process/[slug]">) {
  const { item: stage, items: stages, index, previous, next } = await route.load(props);
  const services = await getServices();
  return (
    <>
      <PageHero
        trail={<Breadcrumbs trail={[{ label: "Process", href: "/process" }]} current={stage.title} />}
        eyebrow={`Stage ${index + 1} of ${stages.length}`}
        title={stage.title}
        description={stage.summary}
        aside={<Orbit icon={stage.id} labels={stage.keywords} />}
      />
      <Container className="py-6">
        <StageTrack stages={stages} index={index} />
      </Container>
      <Section eyebrow="Activities" title="What happens here">
        <ActivitySlider key={stage.id} activities={stage.activities} icon={stage.id} />
      </Section>
      <Section tone="blush" eyebrow="Result" title="What this stage produces">
        <OutputFlow icon={stage.id} inputs={stage.keywords} output={stage.output} />
      </Section>
      <Section eyebrow="Services" title="Where you can ask for it">
        <StageServices services={services.filter((s) => s.stages.includes(stage.id))} />
      </Section>
      <Pager previous={previous} next={next} />
    </>
  );
}
