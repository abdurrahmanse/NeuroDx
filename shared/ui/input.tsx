import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

const field =
  "w-full border bg-background px-4 text-sm placeholder:text-muted-foreground aria-invalid:border-destructive focus:bg-card";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(field, "h-12", className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(field, "min-h-36 py-3", className)} {...props} />;
}
