import { PrincipleStack, PurposeSlider, TeamGlance } from "@/modules/about";
import Link from "next/link";
import { getStages } from "@/modules/process/server";
import { getAreas } from "@/modules/research/server";
import { getMembers } from "@/modules/team/server";
import { ArrowRight } from "@/shared/ui/arrows";
import { Button } from "@/shared/ui/button";
import { aboutContent } from "@/content/home";
import media from "@/content/media.json";
import { pages } from "@/content/pages";
import { getMedia } from "@/shared/lib/media";
import { pageMetadata } from "@/shared/lib/seo";
import { Container } from "@/shared/ui/container";
import { CtaBand } from "@/shared/ui/sections/cta-band";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";
import Image from "next/image";

const marks = ["question", "scale", "lock", "repeat"];

export const metadata = pageMetadata("About", pages.about.description, "/about");

export default async function AboutPage() {
  const [members, areas, stages] = await Promise.all([getMembers(), getAreas(), getStages()]);
  const image = getMedia("education");
  return (
    <>
      <PageHero
        {...pages.about}
        actions={
          <>
            <Button asChild>
              <Link href="/contact">
                Request research <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/team">
                Meet the team <ArrowRight />
              </Link>
            </Button>
          </>
        }
        aside={
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl surface-lift">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        }
      />
      <Section eyebrow="Who we are" title="One team, one job: research" description={aboutContent.story}>
        <TeamGlance
          faces={members.map((m) => ({ href: `/team/${m.slug}`, name: m.name, photo: m.photo }))}
          facts={[
            { icon: "users", label: "Researchers", value: members.length },
            { icon: "map", label: "Fields we are interested in", value: areas.length },
            { icon: "repeat", label: "Stages from question to result", value: stages.length },
          ]}
        />
      </Section>
      <Section tone="blush" eyebrow="Our purpose" title="What we do and why">
        <PurposeSlider />
      </Section>
      <Section
        tone="sand"
        eyebrow="Mission"
        title="What we hold ourselves to"
        description={aboutContent.mission}
      >
        <PrincipleStack
          principles={aboutContent.principles.map((principle, index) => ({
            ...principle,
            icon: marks[index % marks.length],
          }))}
        />
      </Section>
      <CtaBand />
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
