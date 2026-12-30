import "server-only";
import { cacheLife } from "next/cache";
import { areaRepository } from "../data/research-area.repository";

export async function getAreas() {
  "use cache";
  cacheLife("hours");
  return areaRepository.findAll();
}

export async function getArea(slug: string) {
  return (await getAreas()).find((area) => area.slug === slug);
}
