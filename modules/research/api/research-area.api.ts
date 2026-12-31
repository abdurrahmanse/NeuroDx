import { createResourceApi } from "@/shared/api/resource-api";
import { areaSchema, type ResearchArea } from "../domain/research-area.schema";

export const areaApi = createResourceApi<ResearchArea>("research", areaSchema);
