import { PageGuide } from "@/shared/ui/page-guide";
import { FaArrowRight as ArrowRight } from "react-icons/fa6";
import Link from "next/link";
import { contentMetadata, getContent } from "@/modules/content/server";
import { EngagementSteps, Faq, ServiceGrid } from "@/modules/services";
import { getEngagementSteps, getFaqs, getServices } from "@/modules/services/server";
import { fillFacts } from "@/shared/lib/fill-facts";
import { Button } from "@/shared/ui/button";
import { CtaBand } from "@/shared/ui/sections/cta-band";
import { FactList } from "@/shared/ui/sections/fact-list";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

export const generateMetadata = contentMetadata("services", "/services");

export default async function ServicesPage() {
  const [{ services: page }, services, steps, faqs, guides] = await Promise.all([
    getContent("pages"),
    getServices(),
    getEngagementSteps(),
    getFaqs(),
    getContent("guides"),
  ]);
  return (
    <>
      <PageHero
        {...page}
        guide={<PageGuide {...guides.services} />}
        aside={<FactList facts={fillFacts(page.facts, { services: services.length })} />}
      />
      <Section eyebrow="What we offer" title="Pick what you need">
        <ServiceGrid services={services} />
      </Section>
      <Section tone="sand" eyebrow="Working with us" title="From your idea to our report">
        <EngagementSteps steps={steps} />
      </Section>
      <Section
        tone="blush"
        eyebrow="Questions"
        title="Before you write"
        action={
          <Button asChild variant="outline" size="sm">
            <Link href="/process">
              How we work <ArrowRight />
            </Link>
          </Button>
        }
      >
        <Faq items={faqs} />
      </Section>
      <CtaBand />
    </>
  );
}
