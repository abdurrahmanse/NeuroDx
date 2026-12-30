import "server-only";
import { researchAreas } from "@/content/research";
import { areaSchema, type ResearchArea } from "../domain/research-area.schema";

/** Data-source contract. To use a backend, write another implementation and export it below. */
export interface ResearchAreaRepository {
  findAll(): Promise<ResearchArea[]>;
}

const staticRepository: ResearchAreaRepository = {
  findAll: async () => areaSchema.array().parse(researchAreas),
};

export const areaRepository: ResearchAreaRepository = staticRepository;
