import type { MetadataRoute } from "next";
import { contactLink, navigation } from "@/content/navigation";
import { getProposals } from "@/modules/publications/server";
import { getNotes } from "@/modules/notes/server";
import { getAreas } from "@/modules/research/server";
import { getMembers } from "@/modules/team/server";
import { getStages } from "@/modules/process/server";
import { getServices } from "@/modules/services/server";
import { env } from "@/shared/config/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    "",
    ...navigation.map((n) => n.href),
    contactLink.href,
    "/privacy",
    ...(await getProposals()).map((p) => `/publications/${p.id}`),
    ...(await getServices()).map((s) => `/services/${s.id}`),
    ...(await getStages()).map((s) => `/process/${s.id}`),
    ...(await getAreas()).map((a) => `/research/${a.slug}`),
    ...(await getMembers()).map((m) => `/team/${m.slug}`),
    ...(await getNotes()).map((n) => `/notes/${n.slug}`),
  ];
  return paths.map((path) => ({ url: `${env.NEXT_PUBLIC_SITE_URL}${path}` }));
}
