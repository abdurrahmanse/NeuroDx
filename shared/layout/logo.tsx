import Link from "next/link";
import { siteConfig } from "@/content/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span aria-hidden className="size-2.5 rounded-full bg-accent" />
      <span className="display text-2xl">{siteConfig.name}</span>
    </Link>
  );
}
