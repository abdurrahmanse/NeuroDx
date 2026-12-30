import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

export function Badge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn("inline-flex rounded-full bg-muted px-3 py-1 text-xs tracking-wide uppercase", className)}
      {...props}
    />
  );
}
