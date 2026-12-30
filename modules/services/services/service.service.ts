import "server-only";
import { cacheLife } from "next/cache";
import { serviceRepository } from "../data/service.repository";

export async function getServices() {
  "use cache";
  cacheLife("hours");
  return serviceRepository.findAll();
}
