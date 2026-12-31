import "server-only";
import { teamMembers } from "@/content/team";
import { createRepository } from "@/shared/api/repository";
import { env } from "@/shared/config/env";
import { memberApi } from "../api/member.api";
import { memberSchema } from "../domain/member.schema";

export const memberRepository = createRepository({
  source: env.NEXT_PUBLIC_DATA_SOURCE,
  local: async () => memberSchema.array().parse(teamMembers),
  api: memberApi,
});
