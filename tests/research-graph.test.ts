import { describe, expect, it } from "vitest";
import { processStages } from "../content/process";
import { buildResearchGraph, GRAPH_SIZE } from "../modules/systems/domain/build-graph";

const branches = processStages.map((s) => ({ id: s.id, title: s.title, leaves: s.keywords }));
const member = { slug: "a", name: "A", photo: "/a.jpg", interests: ["data"] };

describe("research graph", () => {
  const { nodes, edges } = buildResearchGraph("Team", branches, [member]);

  it("links every edge to existing, uniquely identified nodes", () => {
    const ids = new Set(nodes.map((n) => n.id));
    expect(ids.size).toBe(nodes.length);
    expect(edges.every((e) => ids.has(e.from) && ids.has(e.to))).toBe(true);
  });

  it("keeps nodes inside the canvas", () => {
    expect(nodes.every((n) => n.x > 0 && n.x < GRAPH_SIZE.width && n.y > 0 && n.y < GRAPH_SIZE.height)).toBe(
      true,
    );
  });

  it("connects a member to a branch only through listed interests", () => {
    const linked = edges.filter((e) => e.from === "member:a").map((e) => e.to);
    expect(linked).toEqual(["branch:data"]);
  });
});
