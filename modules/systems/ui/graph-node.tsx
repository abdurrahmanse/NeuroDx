import type { GraphNode } from "../domain/build-graph";

/** Visual for one node, drawn around (0, 0). */
export function GraphNodeShape({ node }: { node: GraphNode }) {
  if (node.kind === "member") {
    const clip = `clip-${node.id.replace(":", "-")}`;
    return (
      <>
        <clipPath id={clip}>
          <circle r="23" />
        </clipPath>
        <image
          href={node.photo}
          x="-23"
          y="-23"
          width="46"
          height="58"
          clipPath={`url(#${clip})`}
          preserveAspectRatio="xMidYMin slice"
        />
        <circle r="23" fill="none" stroke="var(--border)" />
      </>
    );
  }
  if (node.kind === "team") {
    return (
      <>
        <circle r="50" fill="var(--primary)" />
        <text
          textAnchor="middle"
          dy="7"
          fontSize="22"
          fill="var(--primary-foreground)"
          className="font-serif italic"
        >
          {node.label}
        </text>
      </>
    );
  }
  if (node.kind === "branch") {
    return (
      <>
        <circle r="6" fill="var(--accent)" />
        <text textAnchor="middle" dy="-16" fontSize="19" fill="var(--foreground)" className="font-serif">
          {node.label}
        </text>
      </>
    );
  }
  return (
    <>
      <circle r="3.5" fill="var(--card)" stroke="var(--foreground)" />
      <text textAnchor="middle" dy="20" fontSize="12" fill="var(--muted-foreground)">
        {node.label}
      </text>
    </>
  );
}
