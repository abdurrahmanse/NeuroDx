import { describe, expect, it, vi } from "vitest";
import { fillFacts } from "@/shared/lib/fill-facts";

vi.mock("server-only", () => ({}));

describe("local content", () => {
  it("matches every schema a backend must satisfy", async () => {
    const { findContent } = await import("@/modules/content/data/content.repository");
    const { contentSchemas } = await import("@/modules/content/domain/content.schema");
    for (const key of Object.keys(contentSchemas) as (keyof typeof contentSchemas)[]) {
      await expect(findContent(key), key).resolves.toBeTruthy();
    }
  });

  it("provides proposals, questions and engagement steps", async () => {
    const { proposalRepository } = await import("@/modules/publications/data/proposal.repository");
    const { faqRepository } = await import("@/modules/services/data/faq.repository");
    const { engagementStepRepository } = await import("@/modules/services/data/engagement-step.repository");
    for (const repository of [proposalRepository, faqRepository, engagementStepRepository]) {
      expect((await repository.findAll()).length).toBeGreaterThan(0);
    }
  });
});

describe("fillFacts", () => {
  it("fills known names and leaves the rest", () => {
    const facts = [{ icon: "map", label: "Areas", value: "{areas} of {total}" }];
    expect(fillFacts(facts, { areas: 3 })[0]?.value).toBe("3 of {total}");
  });
});
