"use client";

import { FaBars as Menu, FaXmark as X } from "react-icons/fa6";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { useState } from "react";
import { contactLink } from "@/content/navigation";
import { Button } from "@/shared/ui/button";
import { Icon } from "@/shared/ui/icon";
import { NavLinks } from "./nav-links";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
          <Menu />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-50 bg-background p-5 data-[state=open]:animate-in data-[state=open]:fade-in"
        >
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-medium">Menu</Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close menu">
                <X />
              </Button>
            </Dialog.Close>
          </div>
          <NavLinks className="mt-8 space-y-2 text-2xl" onNavigate={close} />
          <Button asChild className="mt-8 w-full">
            <Link href={contactLink.href} onClick={close}>
              <Icon name={contactLink.icon} className="size-4" />
              {contactLink.label}
            </Link>
          </Button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
