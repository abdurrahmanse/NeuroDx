"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/shared/lib/cn";
import { Icon } from "@/shared/ui/icon";
import { Progress } from "./progress";
import { useRotation } from "./use-rotation";

export type ExpandItem = {
  id: string;
  icon: string;
  title: string;
  text: string;
  image: string;
  href: string;
};

/** Picture panels side by side; the chosen one opens wide. */
export function ExpandSlider({ items, tall }: { items: ExpandItem[]; tall?: boolean }) {
  const { ref, active, setActive, playing, delay, hold } = useRotation(items.length, 4500);
  return (
    <div ref={ref} {...hold}>
      <ul className={cn("flex h-[36rem] flex-col gap-3 md:flex-row", tall ? "md:h-[40rem]" : "md:h-[30rem]")}>
        {items.map((item, index) => {
          const open = index === active;
          return (
            <li
              key={item.id}
              onPointerEnter={() => setActive(index)}
              className={cn(
                "relative min-h-0 min-w-0 overflow-hidden rounded-2xl surface transition-[flex-grow] duration-500",
                open ? "grow-[5]" : "grow",
              )}
              style={{ flexBasis: 0 }}
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="object-cover object-top"
              />
              <Link
                href={item.href}
                onFocus={() => setActive(index)}
                onClick={(event) => {
                  // First tap opens a panel, the next one follows the link.
                  if (open) return;
                  event.preventDefault();
                  setActive(index);
                }}
                className="absolute inset-0 flex items-end p-2.5"
              >
                <span
                  className={cn("flex min-w-0 items-center gap-3 rounded-xl p-1.5", open && "w-full glass")}
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-fill text-accent-foreground">
                    <Icon name={item.icon} className="size-5" />
                  </span>
                  <span className={cn("min-w-0", !open && "sr-only")}>
                    <span className="block truncate text-lg display">{item.title}</span>
                    <span className="line-clamp-2 text-sm text-muted-foreground">{item.text}</span>
                  </span>
                </span>
              </Link>
              {open && playing && <Progress delay={delay} />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
