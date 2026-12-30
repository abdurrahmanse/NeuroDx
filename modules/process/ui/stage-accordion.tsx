"use client";

import { ChevronDown } from "lucide-react";
import { Accordion } from "radix-ui";
import { IndexLabel } from "@/shared/ui/index-label";
import { StageIcon } from "./stage-icon";
import type { Stage } from "../domain/stage.schema";

export function StageAccordion({ stages }: { stages: Stage[] }) {
  return (
    <Accordion.Root type="single" collapsible defaultValue={stages[0]?.id} className="border-t">
      {stages.map((stage, index) => (
        <Accordion.Item key={stage.id} value={stage.id} className="border-b">
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center gap-5 py-6 text-left">
              <IndexLabel index={index} />
              <StageIcon id={stage.id} className="size-5 text-muted-foreground" />
              <span className="flex-1 text-xl font-medium">{stage.title}</span>
              <ChevronDown className="size-5 transition-transform group-data-[state=open]:rotate-180" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden pb-8 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div className="grid gap-6 pl-10 md:grid-cols-3">
              <p className="text-muted-foreground">{stage.summary}</p>
              <ul className="list-disc space-y-1 pl-4 text-sm">
                {stage.activities.map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>
              <p className="text-sm">
                <span className="block font-mono text-xs text-muted-foreground uppercase">Output</span>
                {stage.output}
              </p>
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
