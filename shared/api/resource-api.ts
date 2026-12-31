import type { z } from "zod";
import { endpoints, type ResourceName } from "./endpoints";
import { request } from "./request";

export type ResourceApi<T> = {
  name: ResourceName;
  list: () => Promise<T[]>;
  get: (id: string) => Promise<T>;
};

/** The read calls every collection shares: `GET /name` and `GET /name/:id`. */
export function createResourceApi<T>(name: ResourceName, schema: z.ZodType<T>): ResourceApi<T> {
  const path = endpoints[name];
  return {
    name,
    list: () => request(schema.array(), { url: path }),
    get: (id) => request(schema, { url: `${path}/${encodeURIComponent(id)}` }),
  };
}
