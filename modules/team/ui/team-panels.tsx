"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/shared/lib/cn";
import type { Member } from "../domain/member.schema";

/** Five portraits side by side; the one you point at opens. */
export function TeamPanels({ members }: { members: Member[] }) {
  const [open, setOpen] = useState(members[0]?.slug);
  return (
    <ul className="flex flex-col gap-3 md:h-[34rem] md:flex-row">
      {members.map((member) => {
        const active = member.slug === open;
        return (
          <li
            key={member.slug}
            className={cn(
              "relative min-h-24 overflow-hidden rounded-2xl transition-all duration-700 ease-out md:min-w-0",
              active ? "min-h-[28rem] grow-[4]" : "grow",
            )}
            style={{ flexBasis: 0 }}
          >
            <Link
              href={`/team/${member.slug}`}
              onPointerEnter={() => setOpen(member.slug)}
              onFocus={() => setOpen(member.slug)}
              className="absolute inset-0 text-white"
            >
              <Image
                src={member.photo}
                alt={`Portrait of ${member.name}`}
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className={cn(
                  "object-cover object-top transition duration-700",
                  active ? "grayscale-0" : "grayscale",
                )}
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent"
              />
              <span
                className={cn(
                  "absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 transition-opacity duration-500",
                  !active && "md:opacity-0",
                )}
              >
                <span>
                  <span className="block label text-white/70">{member.role}</span>
                  <span className="block display text-3xl">{member.name}</span>
                </span>
                <ArrowUpRight className="size-8 shrink-0" />
              </span>
              {!active && (
                <span
                  aria-hidden
                  className="absolute bottom-5 left-1/2 hidden rotate-180 display text-xl whitespace-nowrap [writing-mode:vertical-rl] md:block"
                >
                  {member.name}
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
