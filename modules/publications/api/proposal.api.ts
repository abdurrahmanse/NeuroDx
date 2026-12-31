import { createResourceApi } from "@/shared/api/resource-api";
import { proposalSchema } from "../domain/proposal.schema";

export const proposalApi = createResourceApi("proposals", proposalSchema);
