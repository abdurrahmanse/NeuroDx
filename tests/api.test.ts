import { describe, expect, it, vi } from "vitest";
import { toApiError } from "@/shared/api/errors";
import { createRepository } from "@/shared/api/repository";

describe("toApiError", () => {
  it("keeps the message and code a backend sends", () => {
    const error = toApiError(503, { error: { code: "not_configured", message: "Not set up." } });
    expect([error.code, error.message, error.status]).toEqual(["not_configured", "Not set up.", 503]);
  });

  it("reports a missing response as a network problem", () => {
    expect(toApiError(undefined, undefined).code).toBe("network");
  });
});

describe("createRepository", () => {
  const api = {
    name: "team" as const,
    list: vi.fn(async () => ["remote"]),
    get: vi.fn(async () => "remote"),
  };
  const local = async () => ["local"];

  it("reads local content by default and the API when told to", async () => {
    await expect(createRepository({ source: "local", local, api }).findAll()).resolves.toEqual(["local"]);
    await expect(createRepository({ source: "api", local, api }).findAll()).resolves.toEqual(["remote"]);
  });
});

describe("neighbours", () => {
  it("wraps around both ends", async () => {
    const { neighbours } = await import("@/shared/lib/neighbours");
    expect(neighbours(["a", "b", "c"], 0)).toEqual(["c", "b"]);
    expect(neighbours(["a", "b", "c"], 2)).toEqual(["b", "a"]);
  });
});
