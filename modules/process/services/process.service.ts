import "server-only";
import { cacheLife } from "next/cache";
import { stageRepository } from "../data/stage.repository";

export async function getStages() {
  "use cache";
  cacheLife("hours");
  return stageRepository.findAll();
}
