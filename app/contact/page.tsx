import { Suspense } from "react";
import { contentMetadata, getContent } from "@/modules/content/server";
import { siteConfig } from "@/content/site";
import { ContactForm } from "@/modules/contact";
import { getAreas } from "@/modules/research/server";
import { getServices } from "@/modules/services/server";
import { Panel } from "@/shared/ui/panel";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";
import { TipList } from "@/shared/ui/tip-list";
import { SocialLinks } from "@/shared/ui/social-links";

export const generateMetadata = contentMetadata("contact", "/contact");

export default async function ContactPage() {
  const [{ contact: page }, { tips }, services, areas] = await Promise.all([
    getContent("pages"),
    getContent("contact"),
    getServices(),
    getAreas(),
  ]);
  return (
    <>
      <PageHero {...page} />
      <Section eyebrow="Enquiry" title="Start here">
        <div className="grid items-start gap-6 lg:grid-cols-[3fr_2fr]">
          <Panel className="p-6 sm:p-8">
            <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-muted" />}>
              <ContactForm
                services={services.map((s) => ({ value: s.id, label: s.title }))}
                domains={areas.map((a) => ({ value: a.slug, label: a.title }))}
              />
            </Suspense>
          </Panel>
          <aside className="space-y-4">
            <TipList tips={tips} />
            <SocialLinks links={siteConfig.links} />
          </aside>
        </div>
      </Section>
    </>
  );
}
