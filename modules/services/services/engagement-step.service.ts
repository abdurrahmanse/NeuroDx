import "server-only";
import { cacheLife } from "next/cache";
import { engagementStepRepository } from "../data/engagement-step.repository";

export async function getEngagementSteps() {
  "use cache";
  cacheLife("hours");
  return engagementStepRepository.findAll();
}
