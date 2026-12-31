import { describe, expect, it } from "vitest";
import { filterPublications } from "../modules/publications/domain/filter-publications";
import { parseBibtex } from "../modules/publications/data/parse-bibtex";

const fixture = `
% a comment
@article{a, title={Older study}, author={Doe, Jane}, journal={Test Journal}, year={2025}, keywords={alpha}}
@article{b, title={Newer study}, author={Roe, Richard}, journal={Test Journal}, year={2026}, doi={10.1000/test}, keywords={beta}}
`;

describe("publications", () => {
  it("returns nothing for a file of comments", () => {
    expect(parseBibtex("% only a comment\n")).toEqual([]);
  });

  it("parses, links the DOI and sorts newest first", () => {
    const [first, second] = parseBibtex(fixture);
    expect(first).toMatchObject({
      title: "Newer study",
      year: 2026,
      url: "https://doi.org/10.1000/test",
      topics: ["beta"],
    });
    expect(second?.authors).toEqual(["Jane Doe"]);
  });

  it("filters by query, topic and year", () => {
    const items = parseBibtex(fixture);
    expect(filterPublications(items, { query: "older", topic: "", year: null })).toHaveLength(1);
    expect(filterPublications(items, { query: "", topic: "beta", year: null })[0]?.title).toBe("Newer study");
    expect(filterPublications(items, { query: "", topic: "beta", year: 2025 })).toHaveLength(0);
  });
});
