import axios from "axios";
import { env } from "@/shared/config/env";
import { toApiError } from "./errors";

/** The only HTTP client in the app. Add authentication headers here when there is a backend. */
export const apiClient = axios.create({
  baseURL: env.NEXT_PUBLIC_API_URL,
  timeout: 10_000,
  headers: { Accept: "application/json" },
});

apiClient.interceptors.response.use(undefined, (error: unknown) => {
  if (!axios.isAxiosError(error)) return Promise.reject(error);
  return Promise.reject(toApiError(error.response?.status, error.response?.data));
});
