"use client";

import { useApiMutation } from "@/shared/api/use-api-mutation";
import { contactApi } from "../api/contact.api";

export function useSendMessage(onSent: () => void) {
  return useApiMutation({
    mutationFn: contactApi.send,
    successMessage: "Message sent. Thank you.",
    onSuccess: onSent,
  });
}
