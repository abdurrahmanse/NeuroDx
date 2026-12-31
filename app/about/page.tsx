import { contentMetadata, getContent } from "@/modules/content/server";
import { AboutHero, CapabilityMap, GoalRoad, PurposeSlider } from "@/modules/about";
import { getServices } from "@/modules/services/server";
import { Container } from "@/shared/ui/container";
import { PhotoCredits } from "@/shared/ui/photo-credits";
import { Section } from "@/shared/ui/sections/section";

export const generateMetadata = contentMetadata("about", "/about");

export default async function AboutPage() {
  const [about, services] = await Promise.all([getContent("about"), getServices()]);
  return (
    <>
      <AboutHero hero={about.hero} />
      <Section eyebrow="What we do" title="One team, seven ways to help">
        <CapabilityMap services={services} />
      </Section>
      <Section tone="blush" eyebrow="Our purpose" title="What we do and why">
        <PurposeSlider items={about.purpose} />
      </Section>
      <Section tone="sand" eyebrow="Goals" title="Where we are heading">
        <GoalRoad goals={about.goals} />
      </Section>
      <Container className="pb-10">
        <PhotoCredits />
      </Container>
    </>
  );
}
