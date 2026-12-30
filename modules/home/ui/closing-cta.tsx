import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { homeContent } from "@/content/home";
import { contactLink } from "@/content/navigation";
import { ParallaxImage } from "@/shared/ui/media/parallax-image";
import { Reveal } from "@/shared/ui/motion/reveal";

export function ClosingCta() {
  return (
    <section className="relative isolate flex min-h-[32rem] items-center justify-center overflow-hidden px-5 py-24 text-center text-white">
      <ParallaxImage image="hero1" className="absolute! inset-0 -z-20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/70" />
      <Reveal className="space-y-7">
        <h2 className="mx-auto max-w-3xl display text-5xl sm:text-7xl">{homeContent.closing.title}</h2>
        <p className="mx-auto max-w-md text-white/80">{homeContent.closing.description}</p>
        <Link
          href={contactLink.href}
          className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 label text-black transition-colors hover:bg-accent hover:text-white"
        >
          Start a project <ArrowRight className="size-4" />
        </Link>
      </Reveal>
    </section>
  );
}
