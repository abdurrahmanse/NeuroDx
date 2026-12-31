import { describe, expect, it } from "vitest";
import { byAuthor } from "@/modules/publications/domain/by-author";
import type { Publication } from "@/modules/publications/domain/publication.schema";

const paper = (authors: string[]) => ({ id: authors.join(), authors }) as unknown as Publication;

describe("byAuthor", () => {
  const list = [paper(["Rakib Hasan", "Someone Else"]), paper(["Abdur Rahim"])];

  it("matches a member regardless of the Md. prefix", () => {
    expect(byAuthor(list, "Md. Rakib Hasan")).toHaveLength(1);
  });

  it("does not match a similar but different name", () => {
    expect(byAuthor(list, "Abdur Rahman")).toHaveLength(0);
  });
});
