import "server-only";
import { cacheLife } from "next/cache";
import { prefetchList } from "@/shared/server/prefetch-list";
import { publicationRepository } from "../data/publication.repository";

export async function getPublications() {
  "use cache";
  cacheLife("hours");
  return publicationRepository.findAll();
}

/** The same list as query state, for the explorer in the browser. */
export async function getPublicationsState() {
  "use cache";
  cacheLife("hours");
  return prefetchList("publications", getPublications);
}
