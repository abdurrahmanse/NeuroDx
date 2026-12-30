import Link from "next/link";
import { pages } from "@/content/pages";
import { siteConfig } from "@/content/site";
import { methodRings } from "@/content/slides";
import { ClosingCta, HeroSlider, Stats } from "@/modules/home";
import { NoteList } from "@/modules/notes";
import { getNotes } from "@/modules/notes/server";
import { ProcessDeck } from "@/modules/process";
import { getStages } from "@/modules/process/server";
import { DomainExplorer, DomainTicker } from "@/modules/research";
import { getAreas } from "@/modules/research/server";
import { EngagementSteps, Faq, ServiceBento } from "@/modules/services";
import { getServices } from "@/modules/services/server";
import { ResearchCycle, ResearchSystems } from "@/modules/systems";
import { TeamPanels } from "@/modules/team";
import { getMembers } from "@/modules/team/server";
import { Button } from "@/shared/ui/button";
import { Orbit } from "@/shared/ui/motion/orbit";
import { ScrollText } from "@/shared/ui/motion/scroll-text";
import { Section } from "@/shared/ui/section";

const more = (href: string, label: string) => (
  <Button asChild variant="outline" size="sm">
    <Link href={href}>{label}</Link>
  </Button>
);

export default async function HomePage() {
  const [areas, stages, members, notes, services] = await Promise.all([
    getAreas(),
    getStages(),
    getMembers(),
    getNotes(),
    getServices(),
  ]);
  const branches = stages.map((s) => ({ id: s.id, title: s.title, leaves: s.keywords, href: "/process" }));

  return (
    <>
      <HeroSlider />
      <DomainTicker areas={areas} />
      <Section eyebrow="Who we are" title="Research you can check">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <ScrollText
            className="display text-3xl leading-snug sm:text-4xl"
            text="We are five computer science students who research how data science and machine learning can answer real questions. We write down every step, test our own results and say what we do not know."
          />
          <ResearchCycle stages={stages} />
        </div>
      </Section>
      <Stats
        items={[
          { value: areas.length, label: "Research domains" },
          { value: services.length, label: "Ways to work with us" },
          { value: stages.length, label: "Research stages" },
          { value: members.length, label: "Researchers" },
        ]}
      />
      <Section eyebrow="Services" title="What we can do for you" action={more("/services", "All services")}>
        <ServiceBento services={services} />
      </Section>
      <Section
        eyebrow="Application areas"
        title="Where data science can help"
        action={more("/research", "Research")}
      >
        <DomainExplorer areas={areas} />
      </Section>
      <Section
        eyebrow={pages.process.eyebrow}
        title={pages.process.title}
        action={more("/process", "Full process")}
      >
        <ProcessDeck stages={stages} />
      </Section>
      <Section eyebrow="Systems" title="Connected, step by step">
        <ResearchSystems teamName={siteConfig.name} branches={branches} members={members} />
      </Section>
      <Section eyebrow="Toolkit" title="Methods in our orbit">
        <Orbit rings={methodRings} label="Question" />
      </Section>
      <Section eyebrow={pages.team.eyebrow} title="The people" action={more("/team", "Team page")}>
        <TeamPanels members={members} />
      </Section>
      <Section eyebrow="Working together" title="From message to handover">
        <EngagementSteps />
        <div className="mt-20">
          <Faq />
        </div>
      </Section>
      <Section eyebrow={pages.notes.eyebrow} title="Latest notes" action={more("/notes", "All notes")}>
        <NoteList notes={notes.slice(0, 3)} />
      </Section>
      <ClosingCta />
    </>
  );
}
