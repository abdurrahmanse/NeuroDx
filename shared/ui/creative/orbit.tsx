import { Icon } from "@/shared/ui/icon";

/** Ideas circling the thing they belong to. Labels stay upright. */
export function Orbit({ icon, labels }: { icon: string; labels: readonly string[] }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm">
      <div aria-hidden className="absolute inset-[12%] rounded-full border border-dashed border-accent/40" />
      <div
        aria-hidden
        className="absolute inset-[30%] rounded-full bg-accent-soft motion-safe:animate-pulse"
      />
      <span className="absolute inset-[37%] flex items-center justify-center rounded-full bg-accent-fill text-accent-foreground surface-lift">
        <Icon name={icon} className="size-10" />
      </span>
      <ul className="absolute inset-0 motion-safe:animate-[spin_40s_linear_infinite]">
        {labels.map((label, index) => {
          const angle = (index / labels.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <li
              key={label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${50 + 38 * Math.cos(angle)}%`, top: `${50 + 38 * Math.sin(angle)}%` }}
            >
              <span className="block max-w-32 rounded-2xl bg-card px-3 py-2 text-center text-xs font-semibold surface motion-safe:animate-[spin_40s_linear_infinite_reverse]">
                {label}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
