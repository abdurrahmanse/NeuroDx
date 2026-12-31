import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

const tones = {
  solid: "bg-accent-fill text-accent-foreground",
  soft: "bg-accent-soft text-accent",
  card: "bg-card text-accent",
};

type Props = ComponentProps<"span"> & { tone?: keyof typeof tones };

/** The tinted disc or tile that frames an icon. Size and corners come from `className`. */
export function IconBadge({ tone = "solid", className, ...props }: Props) {
  return (
    <span
      className={cn("flex shrink-0 items-center justify-center rounded-full", tones[tone], className)}
      {...props}
    />
  );
}
