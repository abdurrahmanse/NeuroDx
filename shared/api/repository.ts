import type { ResourceApi } from "./resource-api";

export type Repository<T> = { findAll: () => Promise<T[]> };

type Options<T> = {
  source: "local" | "api";
  local: () => Promise<T[]>;
  api: ResourceApi<T>;
};

/** One contract for both data sources; services never know which one they use. */
export function createRepository<T>({ source, local, api }: Options<T>): Repository<T> {
  return { findAll: source === "api" ? api.list : local };
}
