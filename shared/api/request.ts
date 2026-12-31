import type { AxiosRequestConfig } from "axios";
import type { z } from "zod";
import { apiClient } from "./client";

/** Sends a request, unwraps the `{ data }` envelope and validates the payload. */
export async function request<T extends z.ZodType>(
  schema: T,
  config: AxiosRequestConfig,
): Promise<z.infer<T>> {
  const response = await apiClient.request<{ data: unknown }>(config);
  return schema.parse(response.data?.data);
}
