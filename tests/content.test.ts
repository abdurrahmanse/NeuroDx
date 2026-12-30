import { describe, expect, it } from "vitest";
import { processStages } from "@/content/process";
import { researchAreas } from "@/content/research";
import { services } from "@/content/services";

describe("service content", () => {
  it("only refers to stages that exist", () => {
    const ids = new Set<string>(processStages.map((s) => s.id));
    for (const service of services) {
      for (const stage of service.stages) expect(ids.has(stage)).toBe(true);
    }
  });

  it("has unique ids for services and research areas", () => {
    expect(new Set(services.map((s) => s.id)).size).toBe(services.length);
    expect(new Set(researchAreas.map((a) => a.slug)).size).toBe(researchAreas.length);
  });
});
