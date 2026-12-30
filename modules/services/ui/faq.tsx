"use client";

import { Plus } from "lucide-react";
import { Accordion } from "radix-ui";
import { faqs } from "@/content/services";

export function Faq() {
  return (
    <Accordion.Root type="single" collapsible className="border-t">
      {faqs.map((item) => (
        <Accordion.Item key={item.q} value={item.q} className="border-b">
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 py-6 text-left">
              <span className="display text-2xl group-hover:text-accent">{item.q}</span>
              <Plus className="size-5 shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-45" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="max-w-2xl pb-6 text-muted-foreground">{item.a}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
