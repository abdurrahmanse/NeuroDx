"use client";

import type { ComponentProps, PointerEvent } from "react";
import { cn } from "@/shared/lib/cn";

/** The one card surface: soft depth and a light that follows the pointer. */
export function Panel({ className, children, ...props }: ComponentProps<"div">) {
  const track = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
  };
  return (
    <div
      onPointerMove={track}
      className={cn(
        "group/panel fx-sheen relative isolate overflow-hidden rounded-xl bg-card surface transition-shadow",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(20rem_circle_at_var(--x)_var(--y),var(--accent-soft),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover/panel:opacity-100"
      />
      {children}
    </div>
  );
}
