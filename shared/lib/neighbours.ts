/** The items before and after `index`, wrapping around the ends. `items` must not be empty. */
export function neighbours<T>(items: readonly T[], index: number): [previous: T, next: T] {
  const at = (step: number) => items[(index + step + items.length) % items.length]!;
  return [at(-1), at(1)];
}
