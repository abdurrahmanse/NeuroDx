"use client";

import dynamic from "next/dynamic";

export const ProcessFlowLazy = dynamic(() => import("./process-flow").then((m) => m.ProcessFlow), {
  ssr: false,
  loading: () => <div className="h-80 animate-pulse border bg-muted" />,
});
