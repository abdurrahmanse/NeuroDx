import { pages } from "@/content/pages";
import { ClosingCta } from "@/modules/home";
import { EngagementSteps, Faq, ServiceList } from "@/modules/services";
import { getServices } from "@/modules/services/server";
import { PageHeader } from "@/shared/layout/page-header";
import { pageMetadata } from "@/shared/lib/seo";
import { Section } from "@/shared/ui/section";

export const metadata = pageMetadata("Services", pages.services.description, "/services");

export default async function ServicesPage() {
  return (
    <>
      <PageHeader {...pages.services} />
      <Section eyebrow="What we offer" title="Six ways to work together">
        <ServiceList services={await getServices()} />
      </Section>
      <Section eyebrow="How it works" title="From message to handover">
        <EngagementSteps />
      </Section>
      <Section eyebrow="Questions" title="Before you write">
        <Faq />
      </Section>
      <ClosingCta />
    </>
  );
}
