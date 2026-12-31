import "server-only";
import { contactTips } from "@/content/contact";
import { aboutHero, goals, homeContent, purposeContent } from "@/content/home";
import { pageGuides, workSplit } from "@/content/guides";
import { pages } from "@/content/pages";
import { privacyItems } from "@/content/privacy";
import { studyContent } from "@/content/study";
import { experimentLoop, readingFunnel, reproducibilityStack } from "@/content/systems";
import { endpoints } from "@/shared/api/endpoints";
import { request } from "@/shared/api/request";
import { env } from "@/shared/config/env";
import { contentSchemas, type Content, type ContentKey } from "../domain/content.schema";

const local: Record<ContentKey, unknown> = {
  pages,
  guides: pageGuides,
  work: workSplit,
  home: homeContent,
  about: { hero: aboutHero, purpose: purposeContent, goals },
  contact: { tips: contactTips },
  privacy: { items: privacyItems },
  systems: { readingFunnel, experimentLoop, reproducibilityStack },
  study: studyContent,
};

/** One document, from the files in content/ or from `GET /content/:key`. */
export async function findContent<K extends ContentKey>(key: K): Promise<Content<K>> {
  const schema = contentSchemas[key];
  const document =
    env.NEXT_PUBLIC_DATA_SOURCE === "api"
      ? await request(schema, { url: `${endpoints.content}/${key}` })
      : schema.parse(local[key]);
  return document as Content<K>;
}
