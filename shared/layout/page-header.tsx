import { ParallaxImage } from "@/shared/ui/media/parallax-image";
import { Container } from "@/shared/ui/container";
import { TextReveal } from "@/shared/ui/motion/text-reveal";

type Props = { eyebrow: string; title: string; description: string; image: string };

/** Full-width photographic opening for inner pages. */
export function PageHeader({ eyebrow, title, description, image }: Props) {
  return (
    <header className="relative isolate flex min-h-[28rem] items-end overflow-hidden border-b text-white sm:min-h-[34rem]">
      <ParallaxImage image={image} preload className="absolute! inset-0 -z-20" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 to-black/25"
      />
      <Container className="space-y-5 pt-32 pb-14">
        <p className="flex items-center gap-3 label">
          <span aria-hidden className="h-px w-10 bg-current" />
          {eyebrow}
        </p>
        <h1 className="max-w-4xl display text-5xl sm:text-7xl lg:text-8xl">
          <TextReveal text={title} />
        </h1>
        <p className="max-w-xl text-lg text-white/80">{description}</p>
      </Container>
    </header>
  );
}
