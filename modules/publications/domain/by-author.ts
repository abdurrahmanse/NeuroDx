import type { Publication } from "./publication.schema";

/** Name words without punctuation or the common prefix "Md". */
const words = (name: string) =>
  name
    .toLowerCase()
    .split(/[^\p{L}]+/u)
    .filter((word) => word && word !== "md");

/** Publications whose author list includes every part of this person's name. */
export function byAuthor(publications: Publication[], name: string) {
  const wanted = words(name);
  return publications.filter((publication) =>
    publication.authors.some((author) => {
      const found = words(author);
      return wanted.every((word) => found.includes(word));
    }),
  );
}
