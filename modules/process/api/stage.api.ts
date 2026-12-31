import { createResourceApi } from "@/shared/api/resource-api";
import { stageSchema, type Stage } from "../domain/stage.schema";

export const stageApi = createResourceApi<Stage>("stages", stageSchema);
