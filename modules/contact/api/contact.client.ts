import { HTTPError } from "ky";
import { apiClient } from "@/shared/http/api-client";
import type { ContactInput } from "../domain/contact.schema";

export async function postContactMessage(input: ContactInput) {
  try {
    await apiClient.post("contact", { json: input, retry: 0 });
  } catch (error) {
    if (error instanceof HTTPError) {
      const body = error.data as { error?: { message?: string } } | undefined;
      throw new Error(body?.error?.message ?? "Your message could not be sent.");
    }
    throw new Error("Network problem. Please try again.");
  }
}
