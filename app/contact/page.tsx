import { IconBadge } from "@/shared/ui/icon-badge";
import { Suspense } from "react";
import { pages } from "@/content/pages";
import { siteConfig } from "@/content/site";
import { ContactForm } from "@/modules/contact";
import { getAreas } from "@/modules/research/server";
import { getServices } from "@/modules/services/server";
import { pageMetadata } from "@/shared/lib/seo";
import { Icon } from "@/shared/ui/icon";
import { Panel } from "@/shared/ui/panel";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";
import { SocialLinks } from "@/shared/ui/social-links";

export const metadata = pageMetadata("Contact", pages.contact.description, "/contact");

const tips = [
  {
    icon: "file",
    title: "What to include",
    text: "The question, the data you have and what you will do with the result.",
  },
  {
    icon: "shield",
    title: "Keep data private",
    text: "Do not send sensitive data in this form. We agree on handling first.",
  },
  {
    icon: "clock",
    title: "Timeline",
    text: "Say when you need it, so we can tell you whether that is realistic.",
  },
];

export default async function ContactPage() {
  const [services, areas] = await Promise.all([getServices(), getAreas()]);
  return (
    <>
      <PageHero {...pages.contact} />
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
            {tips.map(({ icon, title, text }) => (
              <Panel key={title} className="flex gap-4 p-5">
                <IconBadge tone="soft" className="size-10 rounded-lg">
                  <Icon name={icon} className="size-5" />
                </IconBadge>
                <div>
                  <h3 className="text-sm font-bold">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                </div>
              </Panel>
            ))}
            <SocialLinks links={siteConfig.links} />
          </aside>
        </div>
      </Section>
    </>
  );
}
