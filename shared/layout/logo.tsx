import Link from "next/link";
import { siteConfig } from "@/content/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span
        aria-hidden
        className="flex size-8 items-center justify-center rounded-lg bg-accent-fill text-accent-foreground"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 17V7l10 10V7" />
        </svg>
      </span>
      <span className="text-lg display">{siteConfig.name}</span>
    </Link>
  );
}
