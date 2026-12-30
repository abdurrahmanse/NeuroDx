import { Cite } from "@citation-js/core";
import "@citation-js/plugin-bibtex";
import type { Publication } from "../domain/publication.schema";

type CslItem = {
  id: string;
  title?: string;
  author?: { given?: string; family?: string; literal?: string }[];
  "container-title"?: string;
  publisher?: string;
  issued?: { "date-parts"?: number[][] };
  DOI?: string;
  URL?: string;
  keyword?: string;
};

const withoutComments = (source: string) =>
  source
    .split("\n")
    .filter((line) => !line.trimStart().startsWith("%"))
    .join("\n")
    .trim();

const toPublication = (item: CslItem): Publication => ({
  id: item.id,
  title: item.title ?? "Untitled",
  authors: (item.author ?? []).map((a) => a.literal ?? [a.given, a.family].filter(Boolean).join(" ")),
  venue: item["container-title"] ?? item.publisher ?? "",
  year: item.issued?.["date-parts"]?.[0]?.[0] ?? null,
  doi: item.DOI ?? null,
  url: item.URL ?? (item.DOI ? `https://doi.org/${item.DOI}` : null),
  topics:
    item.keyword
      ?.split(",")
      .map((k) => k.trim())
      .filter(Boolean) ?? [],
  bibtex: new Cite([item]).format("bibtex") as string,
});

export function parseBibtex(source: string): Publication[] {
  const bib = withoutComments(source);
  if (!bib) return [];
  return (new Cite(bib).data as CslItem[]).map(toPublication).sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
}
