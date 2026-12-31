import type { ResourceName } from "./endpoints";

/** Cache keys for TanStack Query, so invalidation never relies on a typed string. */
export const queryKeys = {
  all: (resource: ResourceName) => [resource] as const,
  list: (resource: ResourceName) => [resource, "list"] as const,
  detail: (resource: ResourceName, id: string) => [resource, "detail", id] as const,
};
