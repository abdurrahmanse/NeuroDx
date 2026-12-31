import { FaArrowRight as ArrowRight } from "react-icons/fa6";
import Link from "next/link";
import { pages } from "@/content/pages";
import { EngagementSteps, Faq, ServiceGrid } from "@/modules/services";
import { getServices } from "@/modules/services/server";
import { pageMetadata } from "@/shared/lib/seo";
import { Button } from "@/shared/ui/button";
import { CtaBand } from "@/shared/ui/sections/cta-band";
import { FactList } from "@/shared/ui/sections/fact-list";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

export const metadata = pageMetadata("Services", pages.services.description, "/services");

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHero
        {...pages.services}
        aside={
          <FactList
            facts={[
              { icon: "handshake", label: "Ways to work together", value: String(services.length) },
              { icon: "file", label: "Before work starts", value: "Written scope" },
              { icon: "code", label: "At handover", value: "Code and report" },
            ]}
          />
        }
      />
      <Section eyebrow="What we offer" title="Pick what you need">
        <ServiceGrid services={services} />
      </Section>
      <Section tone="sand" eyebrow="Working with us" title="From your idea to our report">
        <EngagementSteps />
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
        <Faq />
      </Section>
      <CtaBand />
    </>
  );
}
