import { ArrowRight } from "@/shared/ui/arrows";
import Link from "next/link";
import { HomeHero, ResearchConsole } from "@/modules/home";
import { PeopleStage } from "@/modules/team";
import { getMembers } from "@/modules/team/server";
import { getContent } from "@/modules/content/server";
import { getStages } from "@/modules/process/server";
import { DomainSlider } from "@/modules/research";
import { getAreas } from "@/modules/research/server";
import { ServiceSlider } from "@/modules/services";
import { getServices } from "@/modules/services/server";
import { Button } from "@/shared/ui/button";
import { CtaBand } from "@/shared/ui/sections/cta-band";
import { Section } from "@/shared/ui/sections/section";

const more = (href: string, label: string) => (
  <Button asChild variant="outline" size="sm">
    <Link href={href}>
      {label} <ArrowRight />
    </Link>
  </Button>
);

export const metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [home, areas, stages, services, members] = await Promise.all([
    getContent("home"),
    getAreas(),
    getStages(),
    getServices(),
    getMembers(),
  ]);
  return (
    <>
      <HomeHero content={home} aside={<ResearchConsole stages={stages} />} />
      <Section
        eyebrow="Research areas"
        title={`${areas.length} fields where data can answer questions`}
        action={more("/research", "All areas")}
      >
        <DomainSlider areas={areas} />
      </Section>
      <Section
        tone="sand"
        eyebrow="Services"
        title="Research services you can request"
        action={more("/services", "All services")}
      >
        <ServiceSlider services={services} />
      </Section>
      <Section
        eyebrow="Team"
        title={`${members.length} people, one standard`}
        action={more("/team", "Meet the team")}
      >
        <PeopleStage members={members} />
      </Section>
      <CtaBand />
    </>
  );
}
