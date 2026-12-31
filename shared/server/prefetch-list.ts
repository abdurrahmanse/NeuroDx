import "server-only";
import { dehydrate } from "@tanstack/react-query";
import type { ResourceName } from "@/shared/api/endpoints";
import { createQueryClient } from "@/shared/api/query-client";
import { queryKeys } from "@/shared/api/query-keys";

/**
 * Loads a collection on the server into query state that a `HydrationBoundary`
 * hands to the browser. Call it inside a `use cache` function.
 */
export async function prefetchList<T>(name: ResourceName, load: () => Promise<T[]>) {
  const client = createQueryClient();
  // A failed load is not fatal here: the browser asks again.
  await client.query({ queryKey: queryKeys.list(name), queryFn: load }).catch(() => {});
  return dehydrate(client);
}
