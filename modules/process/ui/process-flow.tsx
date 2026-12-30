"use client";

import { Background, ReactFlow, type Edge, type Node } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useTheme } from "next-themes";
import type { Stage } from "../domain/stage.schema";

const toNodes = (stages: Stage[]): Node[] =>
  stages.map((stage, i) => ({
    id: stage.id,
    // Two rows of three, the second running right to left.
    position: { x: (i < 3 ? i : 5 - i) * 260, y: i < 3 ? 0 : 160 },
    data: { label: `${i + 1}. ${stage.title}` },
    sourcePosition: (i < 2 ? "right" : i === 2 ? "bottom" : "left") as Node["sourcePosition"],
    targetPosition: (i === 0 ? "left" : i < 3 ? "left" : i === 3 ? "top" : "right") as Node["targetPosition"],
    style: {
      width: 200,
      padding: 16,
      borderRadius: 0,
      background: "var(--card)",
      color: "var(--foreground)",
      border: "1px solid var(--border)",
    },
  }));

const toEdges = (stages: Stage[]): Edge[] =>
  stages.slice(1).map((stage, i) => ({
    id: `${stages[i].id}-${stage.id}`,
    source: stages[i].id,
    target: stage.id,
    type: "smoothstep",
    animated: true,
  }));

export function ProcessFlow({ stages }: { stages: Stage[] }) {
  const { resolvedTheme } = useTheme();
  return (
    <div
      className="h-80 border bg-card"
      role="img"
      aria-label="Diagram of the six research stages, detailed below"
    >
      <ReactFlow
        nodes={toNodes(stages)}
        edges={toEdges(stages)}
        forceColorMode={resolvedTheme === "dark" ? "dark" : "light"}
        fitView
        nodesDraggable={false}
        nodesConnectable={false}
        nodesFocusable={false}
        edgesFocusable={false}
        elementsSelectable={false}
        zoomOnScroll={false}
        preventScrolling={false}
        proOptions={{ hideAttribution: false }}
      >
        <Background />
      </ReactFlow>
    </div>
  );
}
