import "server-only";
import { processStages } from "@/content/process";
import { createRepository } from "@/shared/api/repository";
import { env } from "@/shared/config/env";
import { stageApi } from "../api/stage.api";
import { stageSchema } from "../domain/stage.schema";

export const stageRepository = createRepository({
  source: env.NEXT_PUBLIC_DATA_SOURCE,
  local: async () => stageSchema.array().parse(processStages),
  api: stageApi,
});
