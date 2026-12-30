import { pages } from "@/content/pages";
import { ClosingCta } from "@/modules/home";
import { ProcessDeck, ProcessFlow, StageAccordion } from "@/modules/process";
import { getStages } from "@/modules/process/server";
import { PageHeader } from "@/shared/layout/page-header";
import { pageMetadata } from "@/shared/lib/seo";
import { Section } from "@/shared/ui/section";

export const metadata = pageMetadata("Process", pages.process.description, "/process");

export default async function ProcessPage() {
  const stages = await getStages();
  return (
    <>
      <PageHeader {...pages.process} />
      <Section eyebrow="The path" title="One stage leads to the next">
        <div className="hidden md:block">
          <ProcessFlow stages={stages} />
        </div>
        <div className="md:mt-16">
          <StageAccordion stages={stages} />
        </div>
      </Section>
      <Section eyebrow="Stage by stage" title="The deck">
        <ProcessDeck stages={stages} />
      </Section>
      <ClosingCta />
    </>
  );
}
