import "server-only";
import { researchAreas } from "@/content/research";
import { createRepository } from "@/shared/api/repository";
import { env } from "@/shared/config/env";
import { areaApi } from "../api/research-area.api";
import { areaSchema } from "../domain/research-area.schema";

export const areaRepository = createRepository({
  source: env.NEXT_PUBLIC_DATA_SOURCE,
  local: async () => areaSchema.array().parse(researchAreas),
  api: areaApi,
});
