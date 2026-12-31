"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { aboutHero } from "@/content/home";
import { ArrowRight } from "@/shared/ui/arrows";
import { Button } from "@/shared/ui/button";
import { Icon } from "@/shared/ui/icon";
import { Container } from "@/shared/ui/container";
import { useRotation } from "@/shared/ui/sliders/use-rotation";

const floating = [
  { icon: "research", at: "left-[4%] top-[18%]" },
  { icon: "lightbulb", at: "right-[6%] top-[12%]" },
  { icon: "literature", at: "left-[11%] bottom-[14%]" },
  { icon: "target", at: "right-[10%] bottom-[20%]" },
];

/** A centred statement whose last words keep changing. */
export function AboutHero() {
  const { ref, active } = useRotation(aboutHero.words.length, 2600);

  return (
    <header ref={ref} className="relative isolate overflow-hidden py-24 text-center sm:py-32">
      <div aria-hidden className="absolute inset-0 -z-10 fine-grid" />
      {floating.map((item, index) => (
        <motion.span
          key={item.icon}
          aria-hidden
          className={`absolute hidden size-16 items-center justify-center rounded-2xl bg-card text-accent surface-lift md:flex ${item.at}`}
          animate={{ y: [0, -18, 0], rotate: [-6, 6, -6] }}
          transition={{ duration: 6 + index, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon name={item.icon} className="size-7" />
        </motion.span>
      ))}
      <Container className="space-y-8">
        <p className="label text-accent">About NeuroDx</p>
        <h1 className="mx-auto max-w-4xl text-5xl display sm:text-6xl lg:text-7xl">
          {aboutHero.lead}
          <span className="relative mt-2 block h-[1.15em] overflow-hidden">
            <AnimatePresence initial={false}>
              <motion.span
                key={aboutHero.words[active]}
                className="absolute inset-x-0 gradient-text"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {aboutHero.words[active]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">{aboutHero.text}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/contact">
              Request research <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/services">
              What we offer <ArrowRight />
            </Link>
          </Button>
        </div>
      </Container>
    </header>
  );
}
