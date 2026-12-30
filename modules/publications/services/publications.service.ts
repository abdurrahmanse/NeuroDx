import "server-only";
import { cacheLife } from "next/cache";
import { publicationRepository } from "../data/publication.repository";

export async function getPublications() {
  "use cache";
  cacheLife("hours");
  return publicationRepository.findAll();
}
