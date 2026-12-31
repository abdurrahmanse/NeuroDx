import { describe, expect, it } from "vitest";
import { isRateLimited } from "../modules/contact/services/rate-limit";
import { contactSchema } from "../modules/contact/domain/contact.schema";

const valid = { name: "Test Person", email: "test@example.com", message: "A message that is long enough." };

describe("contact", () => {
  it("accepts a valid message and rejects a filled honeypot", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
    expect(contactSchema.safeParse({ ...valid, website: "spam" }).success).toBe(false);
  });

  it("limits repeated requests and recovers after the window", () => {
    for (let i = 0; i < 5; i++) expect(isRateLimited("a", i)).toBe(false);
    expect(isRateLimited("a", 6)).toBe(true);
    expect(isRateLimited("a", 11 * 60_000)).toBe(false);
  });

  it("keeps an active sender limited through a flood of new addresses", () => {
    for (let i = 0; i < 6; i++) isRateLimited("busy", i);
    for (let i = 0; i < 6000; i++) {
      isRateLimited(`flood-${i}`, 10);
      if (i % 1000 === 0) isRateLimited("busy", 10);
    }
    expect(isRateLimited("busy", 11)).toBe(true);
  });
});
