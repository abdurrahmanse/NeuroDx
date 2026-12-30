import { aboutContent } from "@/content/home";
import media from "@/content/media.json";
import { pages } from "@/content/pages";
import { getMedia } from "@/shared/lib/media";
import { pageMetadata } from "@/shared/lib/seo";
import { Container } from "@/shared/ui/container";
import { Icon } from "@/shared/ui/icon";
import { DeckSlider } from "@/shared/ui/sliders/deck-slider";
import { CtaBand } from "@/shared/ui/sections/cta-band";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";
import Image from "next/image";

const marks = ["question", "scale", "lock", "repeat"];

export const metadata = pageMetadata("About", pages.about.description, "/about");

export default function AboutPage() {
  const image = getMedia("education");
  return (
    <>
      <PageHero
        {...pages.about}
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
      <Section eyebrow="Mission" title="What we hold ourselves to" description={aboutContent.mission}>
        <div className="mx-auto max-w-2xl">
          <DeckSlider
            cards={aboutContent.principles.map((principle, index) => ({
              id: principle.title,
              content: (
                <div className="flex min-h-72 flex-col justify-between gap-8 p-8 sm:p-10">
                  <Icon name={marks[index % marks.length]} className="size-12 text-accent" />
                  <div className="space-y-3">
                    <h3 className="text-3xl display">{principle.title}</h3>
                    <p className="text-lg text-muted-foreground">{principle.text}</p>
                  </div>
                </div>
              ),
            }))}
          />
        </div>
      </Section>
      <CtaBand />
      <Container className="pb-10">
        <details className="text-sm text-muted-foreground">
          <summary className="cursor-pointer font-medium">Photo credits (public domain and CC0)</summary>
          <ul className="mt-4 columns-1 gap-8 md:columns-2">
            {Object.entries(media).map(([key, item]) => (
              <li key={key} className="mb-2 break-inside-avoid">
                <a href={item.source} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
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
