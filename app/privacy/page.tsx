import { contentMetadata, getContent } from "@/modules/content/server";
import { InfoGrid } from "@/shared/ui/info-grid";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

export const generateMetadata = contentMetadata("privacy", "/privacy");

export default async function PrivacyPage() {
  const [{ privacy: page }, { items }] = await Promise.all([getContent("pages"), getContent("privacy")]);
  return (
    <>
      <PageHero {...page} />
      <Section eyebrow="Details" title="In plain words">
        <InfoGrid items={items} />
      </Section>
    </>
  );
}
