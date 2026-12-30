import type { ReactNode } from "react";

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="border border-dashed dot-grid px-6 py-20 text-center">
      <p className="display text-2xl">{title}</p>
      {children && (
        <p className="mx-auto mt-3 max-w-md font-serif text-lg text-muted-foreground italic">{children}</p>
      )}
    </div>
  );
}
