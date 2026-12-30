import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

export function Badge({ className, ...props }: ComponentProps<"span">) {
  return <span className={cn("inline-flex border bg-card px-2.5 py-1 label", className)} {...props} />;
}
