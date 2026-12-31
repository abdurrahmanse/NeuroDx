import { pageMetadata } from "@/shared/lib/seo";
import { Icon, type IconName } from "@/shared/ui/icon";
import { Reveal } from "@/shared/ui/motion/reveal";
import { Panel } from "@/shared/ui/panel";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

const description = "What this website does with your information.";

export const metadata = pageMetadata("Privacy", description, "/privacy");

// Keep this in step with the code: contact route, mailer, rate limit and analytics.
const items: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "mail",
    title: "Contact form",
    text: "Your name, email, message and any optional details are sent to the team by email through the Resend service. This site keeps no database of messages.",
  },
  {
    icon: "shield",
    title: "Spam protection",
    text: "Your network address is held in server memory for a short time to limit how many messages can be sent.",
  },
  {
    icon: "data",
    title: "Visit statistics",
    text: "When the site is hosted on Vercel, Vercel Analytics and Speed Insights measure page views and loading speed.",
  },
  {
    icon: "lock",
    title: "In your browser",
    text: "Your light or dark theme choice is stored in your browser. What you type in the contact form is kept in that browser tab until you send it or close the tab. Do not send sensitive data through the form.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Your information" description={description} />
      <Section eyebrow="Details" title="In plain words">
        <ul className="grid gap-5 sm:grid-cols-2">
          {items.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={(index % 2) * 0.08} className="h-full">
                <Panel className="h-full space-y-3 p-7">
                  <Icon name={item.icon} className="size-8 text-accent" />
                  <h3 className="text-xl display">{item.title}</h3>
                  <p className="text-muted-foreground">{item.text}</p>
                </Panel>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
