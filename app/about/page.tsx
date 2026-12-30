import { aboutContent } from "@/content/home";
import { pages } from "@/content/pages";
import media from "@/content/media.json";
import { ClosingCta } from "@/modules/home";
import { PageHeader } from "@/shared/layout/page-header";
import { pageMetadata } from "@/shared/lib/seo";
import { ParallaxImage } from "@/shared/ui/media/parallax-image";
import { Reveal } from "@/shared/ui/motion/reveal";
import { ScrollText } from "@/shared/ui/motion/scroll-text";
import { Section } from "@/shared/ui/section";
import { IndexLabel } from "@/shared/ui/index-label";

export const metadata = pageMetadata("About", pages.about.description, "/about");

const collage = [
  { image: "research", span: "col-span-2 row-span-2" },
  { image: "bioinformatics", span: "" },
  { image: "agriculture", span: "" },
  { image: "climate", span: "col-span-2" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader {...pages.about} />
      <Section eyebrow="Mission" title="What we are here to do">
        <ScrollText
          text={aboutContent.mission}
          className="max-w-5xl display text-4xl leading-snug sm:text-6xl"
        />
      </Section>
      <div className="grid auto-rows-[12rem] grid-cols-2 gap-1 border-b sm:auto-rows-[16rem] md:grid-cols-4">
        {collage.map((tile) => (
          <ParallaxImage key={tile.image} image={tile.image} sizes="50vw" className={tile.span} />
        ))}
      </div>
      <Section eyebrow="Principles" title="What we hold ourselves to">
        <ol className="border-t">
          {aboutContent.principles.map((p, index) => (
            <li key={p.title} className="group border-b transition-colors hover:bg-card">
              <Reveal className="grid items-baseline gap-4 py-10 md:grid-cols-[5rem_1fr_1fr] md:px-4">
                <IndexLabel index={index} />
                <h3 className="display text-4xl transition-transform duration-500 group-hover:translate-x-3">
                  {p.title}
                </h3>
                <p className="text-muted-foreground">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-sm text-muted-foreground">{aboutContent.disclaimer}</p>
      </Section>
      <Section eyebrow="Credits" title="Photographs">
        <p className="text-muted-foreground">Public domain and CC0 images from Wikimedia Commons.</p>
        <ul className="mt-6 columns-1 gap-8 text-sm md:columns-2">
          {Object.entries(media).map(([key, item]) => (
            <li key={key} className="mb-2 break-inside-avoid">
              <a
                href={item.source}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent"
              >
                {item.title} · {item.license}
              </a>
            </li>
          ))}
        </ul>
      </Section>
      <ClosingCta />
    </>
  );
}
