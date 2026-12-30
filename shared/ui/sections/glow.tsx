/** Soft moving light over a fine grid, behind hero content. */
export function Glow() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 fine-grid" />
      <div className="absolute -top-48 left-1/4 size-[36rem] animate-drift rounded-full bg-accent/15 blur-[120px] motion-reduce:animate-none" />
    </div>
  );
}
