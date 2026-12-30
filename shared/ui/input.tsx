import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

const field =
  "w-full rounded-lg bg-muted px-3.5 text-sm transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring aria-invalid:ring-2 aria-invalid:ring-destructive";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(field, "h-11", className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(field, "min-h-36 py-3", className)} {...props} />;
}
