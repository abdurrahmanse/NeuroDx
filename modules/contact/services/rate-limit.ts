/** Best-effort, per-instance limit. Use a shared store if traffic grows. */
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, now = Date.now(), limit = 5, windowMs = 10 * 60_000) {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  recent.push(now);
  // Re-adding moves the key to the end, so the first key is the least recently seen.
  hits.delete(key);
  hits.set(key, recent);
  // Drop one old entry, not all of them: a flood must not reset everyone's limit.
  if (hits.size > 5000) hits.delete(hits.keys().next().value!);
  return recent.length > limit;
}
