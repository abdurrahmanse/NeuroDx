import { Icon } from "@/shared/ui/icon";
import { Label } from "radix-ui";
import type { ReactNode } from "react";

type Props = { id: string; icon: string; label: string; error?: string; children: ReactNode };

export function Field({ id, icon, label, error, children }: Props) {
  return (
    <div className="space-y-2">
      <Label.Root htmlFor={id} className="flex items-center gap-2 text-sm font-medium">
        <Icon name={icon} className="size-3.5 text-accent" />
        {label}
      </Label.Root>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
