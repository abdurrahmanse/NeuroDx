import "server-only";
import { pageMetadata } from "@/shared/lib/seo";
import type { PageKey } from "../domain/content.schema";
import { getContent } from "./content.service";

/** `generateMetadata` for a page whose title and description come from its copy. */
export const contentMetadata = (key: PageKey, path: string) => async () => {
  const { eyebrow, description } = (await getContent("pages"))[key];
  return pageMetadata(eyebrow, description, path);
};
