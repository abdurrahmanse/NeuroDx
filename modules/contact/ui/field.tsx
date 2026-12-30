import { Label } from "radix-ui";
import type { ReactNode } from "react";

type Props = { id: string; label: string; error?: string; children: ReactNode };

export function Field({ id, label, error, children }: Props) {
  return (
    <div className="space-y-2">
      <Label.Root htmlFor={id} className="text-sm font-medium">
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
