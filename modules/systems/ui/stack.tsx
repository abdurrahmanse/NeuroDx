import { Reveal } from "@/shared/ui/motion/reveal";
import type { Step } from "../domain/types";

/** Layers that each rest on the one below. */
export function Stack({ layers }: { layers: readonly Step[] }) {
  return (
    <ol className="mx-auto max-w-2xl">
      {layers.map((layer, index) => (
        <li key={layer.title}>
          <Reveal delay={(layers.length - index) * 0.07}>
            <div
              className="-mt-px flex items-baseline justify-between gap-4 border bg-card px-6 py-4 transition-transform hover:-translate-y-0.5 hover:border-accent"
              style={{ marginInline: `${(layers.length - 1 - index) * 1.5}%` }}
            >
              <span className="display text-xl">{layer.title}</span>
              <span className="text-right text-sm text-muted-foreground">{layer.note}</span>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
