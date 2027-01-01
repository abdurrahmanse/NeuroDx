"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { Suspense, useEffect } from "react";
import { dockLinks, moreLinks } from "@/content/navigation";
import { cn } from "@/shared/lib/cn";
import { useMenu } from "@/shared/store/menu.store";
import { Icon } from "@/shared/ui/icon";

const item = "relative flex h-16 w-full items-center justify-center transition-transform active:scale-90";
const raised = "/research";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

/** The icon, with a pill behind it that slides to wherever the visitor is. */
function Glyph({ name, active }: { name: string; active: boolean }) {
  return (
    <span className="relative flex h-9 w-14 max-w-full items-center justify-center">
      {active && (
        <motion.span layoutId="dock-pill" className="absolute inset-0 rounded-full bg-accent-soft" />
      )}
      <Icon name={name} className={cn("relative size-5", active ? "text-accent" : "text-muted-foreground")} />
    </span>
  );
}

function More({ pathname }: { pathname: string }) {
  const { open, setOpen, close } = useMenu();

  // A tablet turned sideways gets the top bar, so the sheet must not stay behind.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, [close]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger aria-label="More" title="More" className={item}>
        <Glyph name="grid" active={moreLinks.some(({ href }) => isActive(pathname, href))} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/45 data-[state=open]:animate-in data-[state=open]:fade-in" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-lg rounded-t-3xl bg-background px-3 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))] surface data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom"
        >
          <Dialog.Title className="sr-only">More pages</Dialog.Title>
          <Dialog.Close aria-label="Close menu" className="mx-auto flex h-6 w-24 items-start justify-center">
            <span className="h-1.5 w-12 rounded-full bg-border" />
          </Dialog.Close>
          <ul className="grid grid-cols-5 gap-1 pt-2">
            {moreLinks.map(({ href, label, icon }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href} className="flex justify-center">
                  <Link
                    href={href}
                    onClick={close}
                    aria-label={label}
                    title={label}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex size-14 max-w-full items-center justify-center rounded-2xl transition-transform active:scale-90",
                      active ? "bg-accent-fill text-accent-foreground" : "bg-muted text-accent",
                    )}
                  >
                    <Icon name={icon} className="size-6" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Dock({ pathname }: { pathname: string }) {
  return (
    <motion.nav
      layoutRoot
      aria-label="Main"
      className="site-dock fixed inset-x-0 bottom-0 z-40 rounded-t-3xl pb-[env(safe-area-inset-bottom)] surface glass lg:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5 px-2">
        {dockLinks.map(({ href, label, icon }) => {
          const active = isActive(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-label={label}
                title={label}
                aria-current={active ? "page" : undefined}
                className={item}
              >
                {href === raised ? (
                  <span
                    className={cn(
                      "flex size-14 -translate-y-4 items-center justify-center rounded-2xl bg-accent-fill text-accent-foreground shadow-lg ring-4 ring-background",
                      active && "rounded-full",
                    )}
                  >
                    <Icon name={icon} className="size-6" />
                  </span>
                ) : (
                  <Glyph name={icon} active={active} />
                )}
              </Link>
            </li>
          );
        })}
        <li>
          <More pathname={pathname} />
        </li>
      </ul>
    </motion.nav>
  );
}

function ActiveDock() {
  return <Dock pathname={usePathname()} />;
}

/** Small screens get an app-style bar of icons along the bottom. */
export function MobileNav() {
  return (
    <Suspense fallback={<Dock pathname="" />}>
      <ActiveDock />
    </Suspense>
  );
}
