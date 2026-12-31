"use client";

import { Accordion } from "radix-ui";
import { faqs } from "@/content/services";
import { Icon } from "@/shared/ui/icon";
import { FaPlus } from "react-icons/fa6";

const marks = ["users", "file", "lock", "handshake", "education", "clock"];

export function Faq() {
  return (
    <Accordion.Root type="single" collapsible className="grid items-start gap-3 md:grid-cols-2">
      {faqs.map((item, index) => (
        <Accordion.Item key={item.q} value={item.q} className="rounded-xl bg-card surface-sm">
          <Accordion.Header>
            <Accordion.Trigger className="group fx-bloom flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-bold">
              <span className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Icon name={marks[index % marks.length]} className="size-4" />
                </span>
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
