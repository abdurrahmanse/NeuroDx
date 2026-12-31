"use client";

import { Tabs } from "radix-ui";
import type { ReactNode } from "react";
import { Icon } from "@/shared/ui/icon";

export type SystemView = { id: string; label: string; content: ReactNode };

/** One frame for every research model. */
export function SystemTabs({ views }: { views: SystemView[] }) {
  return (
    <Tabs.Root defaultValue={views[0]?.id}>
      <Tabs.List className="inline-flex flex-wrap gap-1 rounded-xl bg-card p-1" aria-label="Research models">
        {views.map((view) => (
          <Tabs.Trigger
            key={view.id}
            value={view.id}
            className="fx-bloom rounded-lg px-4 py-2 label text-muted-foreground hover:text-foreground data-[state=active]:bg-accent-fill data-[state=active]:text-accent-foreground"
          >
            <Icon name={view.id} className="mr-2 inline size-3.5" />
            {view.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {views.map((view) => (
        <Tabs.Content key={view.id} value={view.id} className="animate-in pt-6 duration-500 fade-in">
          {view.content}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
