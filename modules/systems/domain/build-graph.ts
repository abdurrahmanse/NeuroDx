import { polar } from "./geometry";
import type { Branch } from "./types";

export type GraphMember = { slug: string; name: string; photo: string; interests: string[] };

export type GraphNode = {
  id: string;
  kind: "team" | "branch" | "leaf" | "member";
  label: string;
  x: number;
  y: number;
  href?: string;
  photo?: string;
};

export type GraphEdge = { from: string; to: string };

export const GRAPH_SIZE = { width: 1100, height: 760 };
const CENTER = { x: GRAPH_SIZE.width / 2, y: GRAPH_SIZE.height / 2 };

/**
 * Team in the middle, members around it, branches further out and their leaves on the rim.
 * A member links to a branch only when it appears in their listed interests.
 */
export function buildResearchGraph(teamName: string, branches: Branch[], members: GraphMember[]) {
  const nodes: GraphNode[] = [{ id: "team", kind: "team", label: teamName, ...CENTER }];
  const edges: GraphEdge[] = [];
  const sector = 360 / branches.length;
  const around = (degrees: number, rx: number, ry: number) => polar(degrees, CENTER.x, CENTER.y, rx, ry);

  branches.forEach((branch, index) => {
    const angle = -90 + sector / 2 + index * sector;
    const id = `branch:${branch.id}`;
    nodes.push({ id, kind: "branch", label: branch.title, href: branch.href, ...around(angle, 300, 220) });
    edges.push({ from: "team", to: id });

    const spread = sector * 0.74;
    branch.leaves.forEach((leaf, i) => {
      const offset = branch.leaves.length === 1 ? 0 : (i / (branch.leaves.length - 1) - 0.5) * spread;
      const leafId = `leaf:${branch.id}:${leaf}`;
      nodes.push({ id: leafId, kind: "leaf", label: leaf, ...around(angle + offset, 480, 340) });
      edges.push({ from: id, to: leafId });
    });
  });

  members.forEach((member, index) => {
    const id = `member:${member.slug}`;
    const position = around(-90 + (index * 360) / members.length, 125, 100);
    nodes.push({
      id,
      kind: "member",
      label: member.name,
      photo: member.photo,
      href: `/team/${member.slug}`,
      ...position,
    });
    edges.push({ from: "team", to: id });
    for (const branch of branches) {
      if (member.interests.some((i) => i === branch.id || i === branch.title)) {
        edges.push({ from: id, to: `branch:${branch.id}` });
      }
    }
  });

  return { nodes, edges };
}

/** A node and everything it touches. */
export function neighbourhood(id: string, edges: GraphEdge[]) {
  const set = new Set([id]);
  for (const { from, to } of edges) {
    if (from === id) set.add(to);
    if (to === id) set.add(from);
  }
  return set;
}
