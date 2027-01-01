"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { cn } from "@/shared/lib/cn";
import {
  buildResearchGraph,
  GRAPH_SIZE,
  neighbourhood,
  type GraphMember,
  type GraphNode,
} from "../domain/build-graph";
import type { Branch } from "../domain/types";
import { GraphNodeShape } from "./graph-node";

type Props = { teamName: string; branches: Branch[]; members: GraphMember[] };

/** Interactive map of who and what is connected. Hover or focus a node to trace it. */
export function ResearchGraph({ teamName, branches, members }: Props) {
  const [active, setActive] = useState<string | null>(null);
  // On a narrow screen the map scrolls, so it opens on the team at its centre.
  const centre = useCallback((frame: HTMLDivElement | null) => {
    if (frame) frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2;
  }, []);
  const { nodes, edges } = buildResearchGraph(teamName, branches, members);
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const lit = active && active !== "team" ? neighbourhood(active, edges) : null;

  const wrap = (node: GraphNode, child: React.ReactNode) =>
    node.href ? (
      <Link href={node.href} aria-label={node.label}>
        {child}
      </Link>
    ) : (
      child
    );

  return (
    <figure className="overflow-hidden rounded-2xl bg-card surface">
      <div ref={centre} className="overflow-x-auto" data-lenis-prevent-horizontal>
        <svg
          viewBox={`0 0 ${GRAPH_SIZE.width} ${GRAPH_SIZE.height}`}
          className="w-full min-w-[48rem]"
          role="group"
          aria-label="Research map"
        >
          {edges.map(({ from, to }, index) => {
            const a = byId.get(from)!;
            const b = byId.get(to)!;
            const on = lit ? lit.has(from) && lit.has(to) : false;
            const path = `M${a.x},${a.y} L${b.x},${b.y}`;
            return (
              <g
                key={`${from}-${to}`}
                className={cn("transition-opacity duration-300", lit && !on && "opacity-15")}
              >
                <path d={path} stroke={on ? "var(--accent)" : "var(--border)"} strokeWidth={on ? 2 : 1} />
                {/* A pulse travelling along each link. */}
                <circle r="2.5" fill="var(--accent)" className="motion-reduce:hidden">
                  <animateMotion
                    dur={`${3 + (index % 4)}s`}
                    begin={`${(index % 7) * 0.4}s`}
                    repeatCount="indefinite"
                    path={path}
                  />
                </circle>
              </g>
            );
          })}
          {nodes.map((node) => (
            <g
              key={node.id}
              transform={`translate(${node.x} ${node.y})`}
              className={cn(
                "cursor-pointer transition-opacity duration-300",
                lit && !lit.has(node.id) && "opacity-20",
              )}
              onPointerEnter={() => setActive(node.id)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(node.id)}
              onBlur={() => setActive(null)}
            >
              {wrap(
                node,
                <>
                  <title>{node.label}</title>
                  <GraphNodeShape node={node} />
                </>,
              )}
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="px-5 py-3 label text-muted-foreground">
        Team · members · stages · practices. Hover to trace a connection.
        <span className="md:hidden"> Swipe to see it all.</span>
      </figcaption>
    </figure>
  );
}
