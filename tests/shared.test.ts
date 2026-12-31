import { describe, expect, it, vi } from "vitest";
import { createDetailRoute } from "@/shared/lib/detail-route";
import { enter } from "@/shared/ui/motion/enter";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("not found");
  },
}));

const route = createDetailRoute({
  all: async () => ["a", "b", "c"],
  base: "/items",
  slug: (item) => item,
  title: (item) => item.toUpperCase(),
  description: (item) => `About ${item}`,
  icon: () => "note",
});
const props = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("createDetailRoute", () => {
  it("lists a static page for every item", async () => {
    await expect(route.generateStaticParams()).resolves.toEqual([
      { slug: "a" },
      { slug: "b" },
      { slug: "c" },
    ]);
  });

  it("loads an item with its neighbours", async () => {
    const { item, previous, next } = await route.load(props("a"));
    expect([item, previous.href, next.title]).toEqual(["a", "/items/c", "B"]);
  });

  it("builds metadata, and stops at an unknown slug", async () => {
    await expect(route.generateMetadata(props("b"))).resolves.toMatchObject({
      title: "B",
      alternates: { canonical: "/items/b" },
    });
    await expect(route.load(props("z"))).rejects.toThrow("not found");
  });
});

describe("enter", () => {
  it("returns each offset to rest", () => {
    expect(enter({ x: 40, scale: 0.8 }).whileInView).toEqual({ opacity: 1, x: 0, scale: 1 });
  });
});
