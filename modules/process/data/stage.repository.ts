import "server-only";
import { processStages } from "@/content/process";
import { stageSchema, type Stage } from "../domain/stage.schema";

/** Data-source contract. To use a backend, write another implementation and export it below. */
export interface StageRepository {
  findAll(): Promise<Stage[]>;
}

const staticRepository: StageRepository = {
  findAll: async () => stageSchema.array().parse(processStages),
};

export const stageRepository: StageRepository = staticRepository;
