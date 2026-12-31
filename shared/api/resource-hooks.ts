"use client";

import { useQuery } from "@tanstack/react-query";
import { env } from "@/shared/config/env";
import type { ResourceName } from "./endpoints";
import { queryKeys } from "./query-keys";
import type { ResourceApi } from "./resource-api";

const remote = env.NEXT_PUBLIC_DATA_SOURCE === "api";

/**
 * Query hooks for a collection. With local content the server's data is final,
 * so nothing is requested; with a backend the data refreshes in the browser.
 */
export function createResourceHooks<T>(name: ResourceName, api: ResourceApi<T>) {
  return {
    useList: (initialData?: T[]) =>
      useQuery({ queryKey: queryKeys.list(name), queryFn: api.list, initialData, enabled: remote }),
    useItem: (id: string, initialData?: T) =>
      useQuery({
        queryKey: queryKeys.detail(name, id),
        queryFn: () => api.get(id),
        initialData,
        enabled: remote,
      }),
  };
}
