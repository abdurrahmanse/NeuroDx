"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { currentStage, proposalStages } from "@/content/proposals";
import { cn } from "@/shared/lib/cn";
import { ArrowRight } from "@/shared/ui/arrows";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";
import { Icon } from "@/shared/ui/icon";

type Props = {
  icon: string;
  title: string;
  summary: string;
  tags: readonly string[];
  image: { src: string; alt: string };
};

/** A wide picture that opens up, with the title on glass and the stage beneath. */
export function StudyHero({ icon, title, summary, tags, image }: Props) {
  return (
    <header className="pt-6 pb-4">
      <Container className="space-y-5">
        <motion.div
          className="relative isolate flex min-h-[34rem] items-end overflow-hidden rounded-[2rem] bg-muted surface-lift"
          initial={{ clipPath: "inset(12% 18% round 2rem)" }}
          animate={{ clipPath: "inset(0% 0% round 2rem)" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="absolute inset-0 -z-10"
            initial={{ scale: 1.25 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2 }}
          >
            <Image src={image.src} alt={image.alt} fill preload sizes="100vw" className="object-cover" />
          </motion.div>
          <span
            aria-hidden
            className="absolute inset-0 -z-10 bg-linear-to-tr from-accent/70 via-accent/20 to-transparent"
          />
          <span className="absolute top-5 right-5 flex size-20 items-center justify-center rounded-3xl text-accent glass motion-safe:animate-bounce">
            <Icon name={icon} className="size-9" />
          </span>
          <motion.div
            className="m-3 max-w-3xl space-y-5 rounded-3xl p-6 glass sm:m-6 sm:p-10"
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            <ul className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li key={tag} className="rounded-full bg-card px-3 py-1 text-sm">
                  {tag}
                </li>
              ))}
            </ul>
            <h1 className="text-3xl display sm:text-5xl">{title}</h1>
            <p className="text-lg">{summary}</p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/contact">
                  Discuss this study <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <a href="#method">See the method</a>
              </Button>
            </div>
          </motion.div>
        </motion.div>
        <ol aria-label="Progress" className="grid grid-cols-4 gap-2">
          {proposalStages.map((stage, step) => (
            <motion.li
              key={stage}
              aria-current={step === currentStage ? "step" : undefined}
              className={cn(
                "rounded-2xl p-3 text-center surface sm:p-5",
                step <= currentStage
                  ? "bg-accent-fill text-accent-foreground"
                  : "bg-card text-muted-foreground",
              )}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + step * 0.12 }}
            >
              <span className="block text-2xl display">0{step + 1}</span>
              <span className="block text-sm">{stage}</span>
            </motion.li>
          ))}
        </ol>
        <p className="text-center label text-muted-foreground">
          Proposal stage · not yet published · photo is illustrative
        </p>
      </Container>
    </header>
  );
}
