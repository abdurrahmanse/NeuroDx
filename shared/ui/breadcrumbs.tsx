import Link from "next/link";
import { env } from "@/shared/config/env";
import { JsonLd } from "@/shared/lib/json-ld";
import { Icon } from "./icon";

type Crumb = { label: string; href: string };

/** The way back up, shown and described to search engines. */
export function Breadcrumbs({ trail, current }: { trail: Crumb[]; current: string }) {
  const crumbs = [{ label: "Home", href: "/" }, ...trail];
  return (
    <nav aria-label="Breadcrumb">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [...crumbs, { label: current, href: "" }].map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.label,
            ...(crumb.href && { item: `${env.NEXT_PUBLIC_SITE_URL}${crumb.href}` }),
          })),
        }}
      />
      <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        {crumbs.map((crumb) => (
          <li key={crumb.href} className="flex items-center gap-2">
            <Link href={crumb.href} className="fx-link">
              {crumb.label}
            </Link>
            <span aria-hidden>/</span>
          </li>
        ))}
        <li aria-current="page" className="flex items-center gap-2 text-foreground">
          <Icon name="target" className="size-3 text-accent" />
          {current}
        </li>
      </ol>
    </nav>
  );
}
