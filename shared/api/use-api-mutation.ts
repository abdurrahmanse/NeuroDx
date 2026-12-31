"use client";

import { useMutation, useQueryClient, type QueryKey } from "@tanstack/react-query";
import { toast } from "sonner";
import type { ApiError } from "./errors";

type Options<TInput, TResult> = {
  mutationFn: (input: TInput) => Promise<TResult>;
  successMessage?: string;
  /** Queries to refetch after the change succeeds. */
  invalidates?: QueryKey[];
  onSuccess?: (result: TResult) => void;
};

/** Every write goes through here, so feedback and cache updates behave the same. */
export function useApiMutation<TInput, TResult>(options: Options<TInput, TResult>) {
  const queryClient = useQueryClient();
  return useMutation<TResult, ApiError, TInput>({
    mutationFn: options.mutationFn,
    onSuccess: async (result) => {
      if (options.successMessage) toast.success(options.successMessage);
      await Promise.all(
        (options.invalidates ?? []).map((queryKey) => queryClient.invalidateQueries({ queryKey })),
      );
      options.onSuccess?.(result);
    },
    onError: (error) => toast.error(error.message),
  });
}
