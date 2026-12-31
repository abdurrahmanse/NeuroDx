"use client";

import { IconBadge } from "@/shared/ui/icon-badge";

import { Accordion } from "radix-ui";
import type { Faq as FaqItem } from "../domain/faq.schema";
import { Icon } from "@/shared/ui/icon";
import { FaPlus } from "react-icons/fa6";

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <Accordion.Root type="single" collapsible className="grid items-start gap-3 md:grid-cols-2">
      {items.map((item) => (
        <Accordion.Item key={item.q} value={item.q} className="rounded-xl bg-card surface-sm">
          <Accordion.Header>
            <Accordion.Trigger className="group fx-bloom flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-bold">
              <span className="flex items-center gap-3">
                <IconBadge tone="soft" className="size-9">
                  <Icon name={item.icon} className="size-4" />
                </IconBadge>
                {item.q}
              </span>
              <FaPlus className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-data-[state=open]:rotate-45" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="px-5 pb-5 text-sm text-muted-foreground">{item.a}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
