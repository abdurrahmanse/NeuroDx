import { flushSync } from "react-dom";

/** Applies a theme change behind a circular reveal, where the browser can. */
export function revealTheme(apply: () => void, origin: { x: number; y: number }) {
  const root = document.documentElement;
  if (!document.startViewTransition) return apply();
  root.style.setProperty("--reveal-x", `${origin.x}px`);
  root.style.setProperty("--reveal-y", `${origin.y}px`);
  root.classList.add("theme-switch");
  void document
    .startViewTransition(() => flushSync(apply))
    .finished.finally(() => {
      root.classList.remove("theme-switch");
    });
}
