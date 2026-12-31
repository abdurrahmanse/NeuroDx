"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/shared/lib/cn";
import { ArrowPill } from "@/shared/ui/arrow-pill";
import { Icon } from "@/shared/ui/icon";
import type { Member } from "../domain/member.schema";
import { TreeLines } from "@/shared/ui/creative/tree-lines";

/** A full-bleed portrait with the details on frosted glass along the bottom. */
function Node({ member, lead }: { member: Member; lead?: boolean }) {
  return (
    <Link href={`/team/${member.slug}`} className="group block">
      <span
        className={cn(
          "relative isolate block aspect-3/4 overflow-hidden rounded-3xl bg-muted surface transition duration-300 group-hover:-translate-y-1.5 group-hover:surface-lift",
          lead && "ring-2 surface-lift ring-accent",
        )}
      >
        <Image
          src={member.photo}
          alt={`Portrait of ${member.name}`}
          fill
          sizes={
            lead
              ? "(min-width: 640px) 384px, 100vw"
              : "(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover object-top transition duration-700 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 flex size-10 items-center justify-center rounded-full bg-accent-fill text-accent-foreground">
          <Icon name={badge(member, lead)} className="size-4" />
        </span>
        <span className="absolute inset-x-0 bottom-0 isolate flex flex-col items-center gap-1 px-4 pt-12 pb-4 text-center">
          {/* The blur fades out upwards, so the portrait melts into the details. */}
          <span
            aria-hidden
            className="absolute -inset-x-1 top-0 -bottom-2 -z-10 bg-linear-to-t from-card via-card/85 to-transparent mask-[linear-gradient(to_top,black_55%,transparent_95%)] backdrop-blur-xl"
          />
          {/* A plain wash under the text meets the card's edge with no seam. */}
          <span
            aria-hidden
            className="absolute inset-x-0 -bottom-px -z-10 h-3/4 bg-linear-to-t from-card from-25% to-transparent"
          />
          <span className="block label text-accent">{member.role}</span>
          <span className={cn("block display", lead ? "text-2xl" : "text-lg")}>{member.name}</span>
          <span className="line-clamp-2 text-sm text-foreground/80">{member.headline}</span>
          <ArrowPill>View profile</ArrowPill>
        </span>
      </span>
    </Link>
  );
}

function badge(member: Member, lead?: boolean) {
  if (lead) return "lead";
  return member.background[0]?.kind === "venture" ? "building" : "education";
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
        className="mx-auto max-w-sm"
      >
        <Node member={lead} lead />
      </motion.div>
      <TreeLines count={others.length} active={active} />
      {/* On phones a single trunk on the left joins the list. */}
      <ul className="relative mt-6 space-y-4 pl-8 before:absolute before:-top-6 before:bottom-12 before:left-2 before:w-0.5 before:bg-accent/50 sm:grid sm:grid-cols-2 sm:gap-5 sm:space-y-0 sm:pl-0 sm:before:hidden lg:mt-0 lg:grid-cols-4">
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
            className="relative before:absolute before:top-1/2 before:-left-6 before:h-0.5 before:w-6 before:bg-accent/50 sm:before:hidden"
          >
            <Node member={member} />
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
