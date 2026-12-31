import type { ReactNode } from "react";
import type { Service } from "../domain/service.schema";

const still = "motion-reduce:animate-none";

/** A small living picture for each service. Decorative. */
const visuals: Record<Service["visual"], ReactNode> = {
  compass: (
    <div className="relative size-28 rounded-full bg-accent/25">
      <span className="absolute inset-3 rounded-full bg-card" />
      <span className="absolute inset-7 rounded-full bg-accent-soft" />
      {/* The four points of the compass. */}
      {[
        "top-0.5 left-1/2 -translate-x-1/2",
        "bottom-0.5 left-1/2 -translate-x-1/2",
        "top-1/2 left-0.5 -translate-y-1/2",
        "top-1/2 right-0.5 -translate-y-1/2",
      ].map((place) => (
        <span key={place} className={`absolute size-2 rounded-full bg-accent ${place}`} />
      ))}
      <span
        className={`absolute top-1/2 left-1/2 h-1 w-12 origin-left animate-orbit rounded-full bg-accent [animation-duration:5s] ${still}`}
      />
      <span className="absolute inset-0 m-auto size-3 rounded-full bg-accent" />
    </div>
  ),
  papers: (
    <div className="relative h-28 w-32">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute top-2 left-6 flex h-24 w-20 flex-col gap-1.5 rounded-md bg-background p-2 surface-sm transition-transform duration-500 group-hover:translate-x-[var(--dx)] group-hover:rotate-[var(--r)]"
          style={{ ["--dx" as string]: `${(i - 1) * 2.2}rem`, ["--r" as string]: `${(i - 1) * 9}deg` }}
        >
          {[1, 0.8, 0.9, 0.6].map((w, n) => (
            <span key={n} className="h-1 bg-border" style={{ width: `${w * 100}%` }} />
          ))}
        </span>
      ))}
    </div>
  ),
  bars: (
    <div className="flex h-28 items-end gap-2">
      {[40, 75, 55, 95, 65, 85].map((h, i) => (
        <span
          key={h}
          className={`w-4 origin-bottom animate-pulse bg-accent/70 transition-transform duration-500 group-hover:scale-y-110 ${still}`}
          style={{ height: `${h}%`, animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </div>
  ),
  network: (
    <svg viewBox="0 0 140 110" className="h-28" fill="none" stroke="var(--border)">
      {[20, 55, 90].flatMap((a) =>
        [35, 75].map((b) => <path key={`${a}-${b}`} d={`M15 ${a}L70 ${b}L125 55`} />),
      )}
      {["M15 20L70 35L125 55", "M15 90L70 75L125 55", "M15 55L70 35L125 55"].map((d, i) => (
        <circle key={d} r="4" fill="var(--accent)" stroke="none" className="motion-reduce:hidden">
          <animateMotion path={d} dur="2.4s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {[
        [15, 20],
        [15, 55],
        [15, 90],
        [70, 35],
        [70, 75],
        [125, 55],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="var(--card)" stroke="var(--foreground)" />
      ))}
    </svg>
  ),
  checks: (
    <div className="relative w-40 space-y-2.5 overflow-hidden rounded-lg bg-background p-4 surface-sm">
      {[0.9, 0.7, 0.8, 0.6].map((w, i) => (
        <span key={i} className="flex items-center gap-2 text-xs text-accent">
          ✓ <span className="h-1.5 bg-border" style={{ width: `${w * 100}%` }} />
        </span>
      ))}
      <span className={`absolute inset-x-0 top-2 h-px animate-scan bg-accent ${still}`} />
    </div>
  ),
  cursor: (
    <div className="w-44 rounded-lg bg-background p-4 font-mono text-xs leading-6 surface-sm">
      <p className="text-muted-foreground">§ Results</p>
      <p>Across five seeds…</p>
      <p>
        we observe
        <span className={`ml-0.5 inline-block h-3.5 w-1.5 animate-blink bg-accent align-middle ${still}`} />
      </p>
    </div>
  ),
};

export function ServiceVisual({ name }: { name: Service["visual"] }) {
  return (
    <div aria-hidden className="flex h-40 items-center justify-center bg-muted/60">
      {visuals[name]}
    </div>
  );
}
