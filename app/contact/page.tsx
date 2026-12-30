import { Suspense } from "react";
import { pages } from "@/content/pages";
import { siteConfig } from "@/content/site";
import { ContactForm } from "@/modules/contact";
import { getAreas } from "@/modules/research/server";
import { EngagementSteps, Faq } from "@/modules/services";
import { getServices } from "@/modules/services/server";
import { PageHeader } from "@/shared/layout/page-header";
import { pageMetadata } from "@/shared/lib/seo";
import { Card } from "@/shared/ui/card";
import { ParallaxImage } from "@/shared/ui/media/parallax-image";
import { Section } from "@/shared/ui/section";
import { SocialLinks } from "@/shared/ui/social-links";

export const metadata = pageMetadata("Contact", pages.contact.description, "/contact");

export default async function ContactPage() {
  const [services, areas] = await Promise.all([getServices(), getAreas()]);
  return (
    <>
      <PageHeader {...pages.contact} />
      <Section eyebrow="Enquiry" title="Start here">
        <div className="grid gap-8 lg:grid-cols-[3fr_2fr]">
          <Card className="rounded-3xl">
            <Suspense fallback={<div className="h-96 animate-pulse bg-muted" />}>
              <ContactForm
                services={services.map((s) => ({ value: s.id, label: s.title }))}
                domains={areas.map((a) => ({ value: a.slug, label: a.title }))}
              />
            </Suspense>
          </Card>
          <aside className="relative isolate flex min-h-96 flex-col justify-end overflow-hidden rounded-3xl p-8 text-white">
            <ParallaxImage
              image="research"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="absolute! inset-0 -z-20"
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/60 to-black/20"
            />
            <h3 className="display text-3xl">A good first message includes</h3>
            <ul className="mt-5 space-y-3 text-white/85">
              {[
                "The question you want answered",
                "What data exists, and who may use it",
                "What you will do with the result",
                "When you need it",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="text-accent">
                    →
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <SocialLinks links={siteConfig.links} />
            </div>
          </aside>
        </div>
      </Section>
      <Section eyebrow="Next" title="What happens after you send">
        <EngagementSteps />
      </Section>
      <Section eyebrow="Questions" title="Good to know">
        <Faq />
      </Section>
    </>
  );
}
