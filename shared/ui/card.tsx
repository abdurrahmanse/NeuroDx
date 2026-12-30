import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("border bg-card p-6 sm:p-8", className)} {...props} />;
}
