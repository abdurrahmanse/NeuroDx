"use client";

import { Tabs } from "radix-ui";
import type { ReactNode } from "react";

export type SystemView = { id: string; label: string; content: ReactNode };

/** One frame for every research model. */
export function SystemTabs({ views }: { views: SystemView[] }) {
  return (
    <Tabs.Root defaultValue={views[0]?.id}>
      <Tabs.List className="flex flex-wrap gap-x-8 border-b" aria-label="Research models">
        {views.map((view) => (
          <Tabs.Trigger
            key={view.id}
            value={view.id}
            className="-mb-px border-b border-transparent py-4 label text-muted-foreground data-[state=active]:border-accent data-[state=active]:text-foreground"
          >
            {view.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {views.map((view) => (
        <Tabs.Content key={view.id} value={view.id} className="animate-in pt-12 duration-500 fade-in">
          {view.content}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
