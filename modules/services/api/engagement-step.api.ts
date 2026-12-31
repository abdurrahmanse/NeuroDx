import { createResourceApi } from "@/shared/api/resource-api";
import { engagementStepSchema } from "../domain/engagement-step.schema";

export const engagementStepApi = createResourceApi("engagement", engagementStepSchema);
