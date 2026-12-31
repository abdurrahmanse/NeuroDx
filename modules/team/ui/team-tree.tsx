"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/shared/lib/cn";
import { ArrowRight } from "@/shared/ui/arrows";
import { Icon } from "@/shared/ui/icon";
import { Panel } from "@/shared/ui/panel";
import type { Member } from "../domain/member.schema";
import { TreeLines } from "./tree-lines";

function Node({ member, lead }: { member: Member; lead?: boolean }) {
  return (
    <Link href={`/team/${member.slug}`} className="group block h-full">
      <Panel
        className={cn(
          "flex h-full items-center gap-4 p-5 text-left transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:surface-lift lg:flex-col lg:text-center",
          lead && "surface-lift lg:px-10 lg:py-8",
        )}
      >
        <span className="relative shrink-0">
          {lead && (
            <span
              aria-hidden
              className="absolute -inset-2 rounded-full bg-conic from-accent via-highlight to-accent motion-safe:animate-rotate-slow"
            />
          )}
          <span
            className={cn(
              "relative block overflow-hidden rounded-full bg-muted ring-4 ring-background",
              lead ? "size-28 lg:size-36" : "size-20 lg:size-28",
            )}
          >
            <Image
              src={member.photo}
              alt={`Portrait of ${member.name}`}
              fill
              sizes="160px"
              className="object-cover object-top transition duration-500 group-hover:scale-110"
            />
          </span>
          <span className="absolute -right-1 -bottom-1 flex size-9 items-center justify-center rounded-full bg-accent-fill text-accent-foreground ring-4 ring-background">
            <Icon
              name={lead ? "lead" : member.background[0]?.kind === "venture" ? "building" : "education"}
              className="size-4"
            />
          </span>
        </span>
        <span className="min-w-0 space-y-1">
          <span className="block label text-accent">{member.role}</span>
          <span className={cn("block display", lead ? "text-2xl" : "text-lg")}>{member.name}</span>
          <span className="block text-sm text-muted-foreground">{member.headline}</span>
          <span className="inline-flex items-center gap-2 pt-1 text-sm font-semibold text-accent">
            Profile <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </span>
      </Panel>
    </Link>
  );
}

/** The lead at the top, everyone else connected beneath. */
export function TeamTree({ members }: { members: Member[] }) {
  const [active, setActive] = useState<number | null>(null);
  const lead = members.find((member) => member.isLead) ?? members[0];
  const others = members.filter((member) => member.slug !== lead.slug);

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-md"
      >
        <Node member={lead} lead />
      </motion.div>
      <TreeLines count={others.length} active={active} />
      {/* Below large screens a single trunk on the left joins the list. */}
      <ul className="relative mt-6 space-y-4 pl-8 before:absolute before:-top-6 before:bottom-12 before:left-2 before:w-0.5 before:bg-accent/50 lg:mt-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:space-y-0 lg:pl-0 lg:before:hidden">
        {others.map((member, index) => (
          <motion.li
            key={member.slug}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 + index * 0.12 }}
            onPointerEnter={() => setActive(index)}
            onPointerLeave={() => setActive(null)}
            onFocus={() => setActive(index)}
            onBlur={() => setActive(null)}
            className="relative before:absolute before:top-1/2 before:-left-6 before:h-0.5 before:w-6 before:bg-accent/50 lg:before:hidden"
          >
            <Node member={member} />
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
