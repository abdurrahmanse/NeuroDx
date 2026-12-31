"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "@/shared/ui/icon";
import { CountUp } from "./count-up";

type Face = { href: string; name: string; photo: string };
type Fact = { icon: string; value: number; label: string };

/** Portraits that slide sideways as the page scrolls, over figures that count up. */
export function TeamGlance({ faces, facts }: { faces: Face[]; facts: Fact[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-2%"]);

  return (
    <div ref={ref} className="space-y-10">
      <div className="overflow-hidden px-3 py-6">
        <motion.ul style={{ x }} className="flex justify-center gap-2 sm:gap-5">
          {faces.map((face, index) => (
            <li
              key={face.href}
              className={cn("max-w-48 flex-1", index % 2 ? "translate-y-5" : "-translate-y-2")}
            >
              <Link href={face.href} className="group block">
                <span className="relative block aspect-3/4 overflow-hidden rounded-full bg-muted surface">
                  <Image
                    src={face.photo}
                    alt={face.name}
                    fill
                    sizes="192px"
                    className="object-cover object-top grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </span>
              </Link>
            </li>
          ))}
        </motion.ul>
      </div>
      <dl className="grid gap-5 sm:grid-cols-3">
        {facts.map((fact, index) => (
          <motion.div
            key={fact.label}
            initial={{ opacity: 0, x: (index - 1) * 80, y: index === 1 ? 50 : 0 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center gap-2 text-center"
          >
            <Icon name={fact.icon} className="size-6 text-accent" />
            <dd className="gradient-text text-7xl display">
              <CountUp value={fact.value} />
            </dd>
            <dt className="text-muted-foreground">{fact.label}</dt>
          </motion.div>
        ))}
      </dl>
    </div>
  );
}
