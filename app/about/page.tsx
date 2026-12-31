import media from "@/content/media.json";
import { pages } from "@/content/pages";
import { AboutHero, CapabilityMap, GoalRoad, PurposeSlider } from "@/modules/about";
import { pageMetadata } from "@/shared/lib/seo";
import { Container } from "@/shared/ui/container";
import { Section } from "@/shared/ui/sections/section";

export const metadata = pageMetadata("About", pages.about.description, "/about");

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Section eyebrow="What we do" title="One team, seven ways to help">
        <CapabilityMap />
      </Section>
      <Section tone="blush" eyebrow="Our purpose" title="What we do and why">
        <PurposeSlider />
      </Section>
      <Section tone="sand" eyebrow="Goals" title="Where we are heading">
        <GoalRoad />
      </Section>
      <Container className="pb-10">
        <details className="text-sm text-muted-foreground">
          <summary className="cursor-pointer font-medium">Photo credits (public domain and CC0)</summary>
          <ul className="mt-4 columns-1 gap-8 md:columns-2">
            {Object.entries(media).map(([key, item]) => (
              <li key={key} className="mb-2 break-inside-avoid">
                <a href={item.source} target="_blank" rel="noopener noreferrer" className="fx-link">
                  {item.title} · {item.license}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </Container>
    </>
  );
}
