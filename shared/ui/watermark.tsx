import { cn } from "@/shared/lib/cn";

/**
 * A large faded number behind a card. It is decoration, so it is drawn by CSS:
 * screen readers and contrast checks do not treat it as text to be read.
 */
export function Watermark({ mark, className }: { mark: string | number; className?: string }) {
  return <span aria-hidden data-mark={mark} className={cn("before:content-[attr(data-mark)]", className)} />;
}
