import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Publication } from "../domain/publication.schema";
import { parseBibtex } from "./parse-bibtex";

export interface PublicationRepository {
  findAll(): Promise<Publication[]>;
}

const bibtexRepository: PublicationRepository = {
  findAll: async () =>
    parseBibtex(await readFile(path.join(process.cwd(), "content/publications.bib"), "utf8")),
};

export const publicationRepository: PublicationRepository = bibtexRepository;
