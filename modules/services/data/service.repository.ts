import "server-only";
import { services } from "@/content/services";
import { serviceSchema, type Service } from "../domain/service.schema";

export interface ServiceRepository {
  findAll(): Promise<Service[]>;
}

const staticRepository: ServiceRepository = {
  findAll: async () => serviceSchema.array().parse(services),
};

export const serviceRepository: ServiceRepository = staticRepository;
