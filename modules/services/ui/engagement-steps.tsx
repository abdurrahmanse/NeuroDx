import { Watermark } from "@/shared/ui/watermark";
import { IconBadge } from "@/shared/ui/icon-badge";
import type { EngagementStep } from "../domain/engagement-step.schema";
import { Icon } from "@/shared/ui/icon";
import { Panel } from "@/shared/ui/panel";

export function EngagementSteps({ steps }: { steps: EngagementStep[] }) {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title}>
          <Panel className="h-full space-y-4 p-6 transition-transform hover:-translate-y-1.5">
            <span className="flex items-center justify-between">
              <IconBadge className="size-12">
                <Icon name={step.icon} className="size-5" />
              </IconBadge>
              <Watermark mark={index + 1} className="text-5xl display text-accent/20" />
            </span>
            <h3 className="text-xl display">{step.title}</h3>
            <p className="text-muted-foreground">{step.text}</p>
          </Panel>
        </li>
      ))}
    </ol>
  );
}
