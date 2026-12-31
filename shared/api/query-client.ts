import { QueryClient } from "@tanstack/react-query";

/** The one set of query defaults, for the browser and for server prefetching. */
export const createQueryClient = () =>
  new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, refetchOnWindowFocus: false } } });
