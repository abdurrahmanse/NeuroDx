import "server-only";
import { proposals, studies } from "@/content/proposals";
import { studyVisuals } from "@/content/study-visuals";
import { createRepository } from "@/shared/api/repository";
import { env } from "@/shared/config/env";
import { proposalApi } from "../api/proposal.api";
import { proposalSchema } from "../domain/proposal.schema";

export const proposalRepository = createRepository({
  source: env.NEXT_PUBLIC_DATA_SOURCE,
  local: async () =>
    proposalSchema
      .array()
      .parse(proposals.map((item) => ({ ...item, study: studies[item.id], visual: studyVisuals[item.id] }))),
  api: proposalApi,
});
