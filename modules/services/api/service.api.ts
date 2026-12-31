import { createResourceApi } from "@/shared/api/resource-api";
import { serviceSchema, type Service } from "../domain/service.schema";

export const serviceApi = createResourceApi<Service>("services", serviceSchema);
