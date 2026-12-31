import { ArrowRight } from "./arrows";

/** A call to action inside a `group`: the arrow's dot floods the whole pill on hover. */
export function ArrowPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative isolate inline-flex items-center gap-3 overflow-hidden rounded-full bg-accent-soft py-1 pr-1 pl-4 text-sm font-semibold text-accent transition-colors duration-300 group-hover:text-accent-foreground group-focus-visible:text-accent-foreground">
      <span
        aria-hidden
        className="absolute top-1 right-1 -z-10 h-7 w-7 rounded-full bg-accent-fill transition-all duration-500 group-hover:top-0 group-hover:right-0 group-hover:h-full group-hover:w-full group-focus-visible:top-0 group-focus-visible:right-0 group-focus-visible:h-full group-focus-visible:w-full"
      />
      {children}
      <span className="flex size-7 items-center justify-center text-accent-foreground">
        <ArrowRight className="size-3.5 -rotate-45 transition-transform duration-500 group-hover:rotate-0" />
      </span>
    </span>
  );
}
