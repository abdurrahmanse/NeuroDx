import { createResourceApi } from "@/shared/api/resource-api";
import { memberSchema, type Member } from "../domain/member.schema";

export const memberApi = createResourceApi<Member>("team", memberSchema);
