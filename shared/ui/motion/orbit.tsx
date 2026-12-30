import { cn } from "@/shared/lib/cn";

type Props = { rings: readonly (readonly string[])[]; label: string };

const sizes = ["34%", "64%", "96%"];
const speeds = ["60s", "90s", "130s"];

/** Concentric rings of terms turning in opposite directions. Hover to hold still. */
export function Orbit({ rings, label }: Props) {
  return (
    <div className="group relative mx-auto aspect-square w-full max-w-3xl">
      <div className="absolute inset-0 m-auto flex size-24 items-center justify-center rounded-full bg-primary text-center sm:size-32">
        <span className="px-2 display text-lg text-primary-foreground italic sm:text-2xl">{label}</span>
      </div>
      {rings.map((ring, r) => (
        <ul
          key={r}
          className={cn(
            "absolute inset-0 m-auto aspect-square animate-orbit rounded-full border group-hover:[animation-play-state:paused] motion-reduce:animate-none",
            r % 2 && "[animation-direction:reverse]",
          )}
          style={{ width: sizes[r], height: sizes[r], animationDuration: speeds[r] }}
        >
          {ring.map((term, i) => {
            const angle = (i / ring.length) * 2 * Math.PI + r;
            return (
              <li
                key={term}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${(50 + 50 * Math.cos(angle)).toFixed(2)}%`,
                  top: `${(50 + 50 * Math.sin(angle)).toFixed(2)}%`,
                }}
              >
                {/* Counter-rotates so the text stays level. */}
                <span
                  className={cn(
                    "block animate-orbit rounded-full border bg-background px-2 py-1 text-[0.6rem] whitespace-nowrap group-hover:[animation-play-state:paused] motion-reduce:animate-none sm:px-3 sm:text-xs",
                    !(r % 2) && "[animation-direction:reverse]",
                  )}
                  style={{ animationDuration: speeds[r] }}
                >
                  {term}
                </span>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}
