import "server-only";
import { engagementSteps } from "@/content/services";
import { createRepository } from "@/shared/api/repository";
import { env } from "@/shared/config/env";
import { engagementStepApi } from "../api/engagement-step.api";
import { engagementStepSchema } from "../domain/engagement-step.schema";

export const engagementStepRepository = createRepository({
  source: env.NEXT_PUBLIC_DATA_SOURCE,
  local: async () => engagementStepSchema.array().parse(engagementSteps),
  api: engagementStepApi,
});
