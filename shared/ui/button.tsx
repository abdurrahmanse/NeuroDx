import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

const buttonVariants = cva(
  "fx-shine inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold tracking-wider whitespace-nowrap uppercase transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:transition-transform",
  {
    variants: {
      variant: {
        primary:
          "bg-accent-fill text-accent-foreground surface-sm hover:-translate-y-0.5 hover:surface-lift active:translate-y-0",
        outline: "bg-primary text-primary-foreground hover:-translate-y-0.5 hover:surface-lift",
        ghost: "hover:bg-accent-soft hover:-translate-y-0.5",
      },
      size: { sm: "h-9 px-3.5", md: "h-11 px-5", icon: "size-9" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
