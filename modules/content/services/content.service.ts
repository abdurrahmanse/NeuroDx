import "server-only";
import { cacheLife } from "next/cache";
import { findContent } from "../data/content.repository";
import type { Content, ContentKey } from "../domain/content.schema";

export async function getContent<K extends ContentKey>(key: K): Promise<Content<K>> {
  "use cache";
  cacheLife("hours");
  return findContent(key);
}
