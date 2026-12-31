import "server-only";
import { services } from "@/content/services";
import { createRepository } from "@/shared/api/repository";
import { env } from "@/shared/config/env";
import { serviceApi } from "../api/service.api";
import { serviceSchema } from "../domain/service.schema";

export const serviceRepository = createRepository({
  source: env.NEXT_PUBLIC_DATA_SOURCE,
  local: async () => serviceSchema.array().parse(services),
  api: serviceApi,
});
