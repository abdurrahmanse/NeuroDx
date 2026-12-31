import { engagementSteps } from "@/content/services";
import { Icon } from "@/shared/ui/icon";
import { Panel } from "@/shared/ui/panel";

export function EngagementSteps() {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {engagementSteps.map((step, index) => (
        <li key={step.title}>
          <Panel className="h-full space-y-4 p-6 transition-transform hover:-translate-y-1.5">
            <span className="flex items-center justify-between">
              <span className="flex size-12 items-center justify-center rounded-full bg-accent-fill text-accent-foreground">
                <Icon name={step.icon} className="size-5" />
              </span>
              <span aria-hidden className="text-5xl display text-accent/20">
                {index + 1}
              </span>
            </span>
            <h3 className="text-xl display">{step.title}</h3>
            <p className="text-muted-foreground">{step.text}</p>
          </Panel>
        </li>
      ))}
    </ol>
  );
}
