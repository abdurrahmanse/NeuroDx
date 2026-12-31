"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { navigation } from "@/content/navigation";
import { cn } from "@/shared/lib/cn";
import { Icon } from "@/shared/ui/icon";

type Props = { className?: string; onNavigate?: () => void };

function Links({ className, onNavigate, pathname }: Props & { pathname: string }) {
  return (
    <ul className={className}>
      {navigation.map(({ href, label, icon }) => {
        const active = pathname.startsWith(href);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "block rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:max-xl:px-2",
                active && "bg-muted text-foreground",
              )}
            >
              <Icon name={icon} className="mr-2 inline size-3.5 text-accent lg:max-xl:hidden" />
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
