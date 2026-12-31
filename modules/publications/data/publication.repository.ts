import "server-only";
import { createRepository } from "@/shared/api/repository";
import { env } from "@/shared/config/env";
import { publicationApi } from "../api/publication.api";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Publication } from "../domain/publication.schema";
import { parseBibtex } from "./parse-bibtex";

const local: () => Promise<Publication[]> = async () =>
  parseBibtex(await readFile(path.join(process.cwd(), "content/publications.bib"), "utf8"));

export const publicationRepository = createRepository({
  source: env.NEXT_PUBLIC_DATA_SOURCE,
  local,
  api: publicationApi,
});
