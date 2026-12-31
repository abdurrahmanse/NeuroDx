"use client";

import { Icon } from "@/shared/ui/icon";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/shared/lib/cn";
import { ArrowRight } from "@/shared/ui/arrows";
import { useRotation } from "@/shared/ui/sliders/use-rotation";
import type { Member } from "../domain/member.schema";

/** Portraits in a row; the spotlight moves from person to person. */
export function PeopleStage({ members }: { members: Member[] }) {
  const { ref, active, setActive, hold } = useRotation(members.length, 3000);
  const member = members[active];
  return (
    <div ref={ref} {...hold} className="flex flex-col items-center gap-8 text-center">
      <ul className="flex justify-center -space-x-4 sm:-space-x-6">
        {members.map((item, index) => (
          <li key={item.slug} style={{ zIndex: index === active ? 10 : 0 }}>
            <button
              type="button"
              aria-label={item.name}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              onPointerEnter={() => setActive(index)}
              className={cn(
                "relative block size-20 overflow-hidden rounded-full bg-muted ring-4 ring-background transition duration-500 sm:size-36",
                index === active ? "-translate-y-3 scale-110 ring-accent" : "opacity-70 grayscale",
              )}
            >
              <Image src={item.photo} alt="" fill sizes="160px" className="object-cover object-top" />
            </button>
          </li>
        ))}
      </ul>
      <AnimatePresence mode="wait">
        <motion.div
          key={member.slug}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="space-y-2"
        >
          <p className="text-3xl display">{member.name}</p>
          <p className="flex items-center justify-center gap-2 text-muted-foreground">
            <Icon name={member.isLead ? "lead" : "computer"} className="size-4 text-accent" />
            {member.role}
          </p>
          <Link
            href={`/team/${member.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent"
          >
            View profile <ArrowRight />
          </Link>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
