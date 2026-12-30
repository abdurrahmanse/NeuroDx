"use client";

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Publication } from "../domain/publication.schema";

export default function YearChart({ publications }: { publications: Publication[] }) {
  const counts = new Map<number, number>();
  for (const { year } of publications) if (year) counts.set(year, (counts.get(year) ?? 0) + 1);
  const data = [...counts].sort(([a], [b]) => a - b).map(([year, count]) => ({ year, count }));
  return (
    <figure className="h-48">
      <figcaption className="sr-only">Publications per year</figcaption>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="year" stroke="var(--muted-foreground)" tickLine={false} fontSize={12} />
          <YAxis
            allowDecimals={false}
            width={28}
            stroke="var(--muted-foreground)"
            tickLine={false}
            fontSize={12}
          />
          <Tooltip
            cursor={{ fill: "var(--muted)" }}
            contentStyle={{ background: "var(--card)", border: "1px solid var(--border)" }}
          />
          <Bar
            dataKey="count"
            name="Publications"
            fill="var(--accent)"
            radius={[4, 4, 0, 0]}
            maxBarSize={48}
          />
        </BarChart>
      </ResponsiveContainer>
    </figure>
  );
}
