"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { heroSlides } from "@/content/slides";
import { cn } from "@/shared/lib/cn";
import { getMedia } from "@/shared/lib/media";
import { Container } from "@/shared/ui/container";
import { SliderControls } from "@/shared/ui/media/slider-controls";
import { useSlider } from "@/shared/ui/media/use-slider";

const DELAY = 7000;

/** Full-screen opening slider with a slow zoom and timed progress bars. */
export function HeroSlider() {
  const { viewport, ...slider } = useSlider({ delay: DELAY });
  return (
    <section
      className="dark relative border-b text-white"
      aria-roledescription="carousel"
      aria-label="Highlights"
    >
      <div ref={viewport} className="overflow-hidden">
        <ul className="flex">
          {heroSlides.map((slide, index) => {
            const active = index === slider.selected;
            const { src, alt } = getMedia(slide.image);
            return (
              <li
                key={slide.title}
                inert={!active}
                className="relative isolate flex h-[calc(100svh-4rem)] max-h-[60rem] min-h-[36rem] min-w-0 shrink-0 grow-0 basis-full items-center overflow-hidden"
              >
                <div
                  key={active ? "on" : "off"}
                  className={cn(
                    "absolute inset-0 -z-20",
                    active && "animate-kenburns motion-reduce:animate-none",
                  )}
                >
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    preload={index === 0}
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/60 to-black/20"
                />
                <Container>
                  <motion.div
                    initial={false}
                    animate={active ? "in" : "out"}
                    variants={{ in: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
                    className="max-w-3xl space-y-8"
                  >
                    {[
                      <p key="k" className="flex items-center gap-3 label">
                        <span aria-hidden className="h-px w-10 bg-current" />
                        {slide.kicker}
                      </p>,
                      index === 0 ? (
                        <h1 key="t" className="display text-5xl sm:text-7xl lg:text-8xl">
                          {slide.title}
                        </h1>
                      ) : (
                        <p key="t" className="display text-5xl sm:text-7xl lg:text-8xl">
                          {slide.title}
                        </p>
                      ),
                      <Link
                        key="c"
                        href={slide.href}
                        className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 label text-black transition-colors hover:bg-accent hover:text-white"
                      >
                        {slide.cta} <ArrowRight className="size-4" />
                      </Link>,
                    ].map((child, i) => (
                      <motion.div
                        key={i}
                        data-reveal
                        variants={{ in: { opacity: 1, y: 0 }, out: { opacity: 0, y: 40 } }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {child}
                      </motion.div>
                    ))}
                  </motion.div>
                </Container>
              </li>
            );
          })}
        </ul>
      </div>
      <Container className="absolute inset-x-0 bottom-6 flex items-center gap-6">
        <ol className="flex flex-1 gap-3">
          {heroSlides.map((slide, index) => (
            <li key={slide.title} className="max-w-40 flex-1">
              <button
                type="button"
                aria-label={`Slide ${index + 1}: ${slide.kicker}`}
                aria-current={index === slider.selected}
                onClick={() => slider.goTo(index)}
                className="block w-full py-3"
              >
                <span className="block h-0.5 bg-white/30">
                  {index === slider.selected && (
                    <span
                      className={cn(
                        "block h-full origin-left bg-white",
                        slider.autoplay && "animate-progress",
                      )}
                      style={{ animationDuration: `${DELAY}ms` }}
                    />
                  )}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <SliderControls previous={slider.previous} next={slider.next} />
      </Container>
    </section>
  );
}
