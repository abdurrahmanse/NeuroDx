"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { navigation } from "@/content/navigation";
import { cn } from "@/shared/lib/cn";

type Props = { className?: string; onNavigate?: () => void };

function Links({ className, onNavigate, pathname }: Props & { pathname: string }) {
  return (
    <ul className={className}>
      {navigation.map(({ href, label }) => {
        const active = pathname.startsWith(href);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "block px-3 py-2 label hover:bg-muted",
                active && "bg-primary text-primary-foreground",
              )}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ActiveLinks(props: Props) {
  return <Links {...props} pathname={usePathname()} />;
}

export function NavLinks(props: Props) {
  return (
    <Suspense fallback={<Links {...props} pathname="" />}>
      <ActiveLinks {...props} />
    </Suspense>
  );
}
