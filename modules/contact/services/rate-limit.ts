/** Best-effort, per-instance limit. Use a shared store if traffic grows. */
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, now = Date.now(), limit = 5, windowMs = 10 * 60_000) {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > limit;
}
