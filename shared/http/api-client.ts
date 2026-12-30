import ky from "ky";
import { z } from "zod";
import { env } from "@/shared/config/env";

/** The only HTTP client the browser uses. Change NEXT_PUBLIC_API_URL to move to another backend. */
export const apiClient = ky.create({
  prefix: env.NEXT_PUBLIC_API_URL,
  timeout: 10_000,
  retry: { limit: 1 },
});

/** GETs a `{ data }` envelope and validates the payload. */
export async function getData<T extends z.ZodType>(path: string, schema: T): Promise<z.infer<T>> {
  const body = await apiClient.get(path).json<{ data: unknown }>();
  return schema.parse(body.data);
}
