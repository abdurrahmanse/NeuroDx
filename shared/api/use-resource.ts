"use client";

import { useQuery } from "@tanstack/react-query";
import { env } from "@/shared/config/env";
import { queryKeys } from "./query-keys";
import type { ResourceApi } from "./resource-api";

/*
 * With local content the server's data is final, so nothing is requested;
 * with a backend the data refreshes in the browser.
 */
const remote = env.NEXT_PUBLIC_DATA_SOURCE === "api";

export const useResourceList = <T>(api: ResourceApi<T>, initialData?: T[]) =>
  useQuery({ queryKey: queryKeys.list(api.name), queryFn: api.list, initialData, enabled: remote });

export const useResourceItem = <T>(api: ResourceApi<T>, id: string, initialData?: T) =>
  useQuery({
    queryKey: queryKeys.detail(api.name, id),
    queryFn: () => api.get(id),
    initialData,
    enabled: remote,
  });
