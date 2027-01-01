import { expect, test } from "@playwright/test";
import { watchErrors } from "./watch-errors";

// One of each kind of page.
const paths = [
  "/",
  "/about",
  "/team",
  "/team/abdur-rahman",
  "/services",
  "/services/data",
  "/research",
  "/research/medical-ai",
  "/process",
  "/process/data",
  "/publications",
  "/publications/skin",
  "/notes",
  "/notes/reproducibility-checklist",
  "/contact",
  "/privacy",
];

for (const path of paths) {
  test(`${path} renders cleanly and fits the screen`, async ({ page }) => {
    const errors = watchErrors(page);
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    // Walk down the page so that everything that waits to be seen appears.
    for (let step = 0; step < 8; step++) await page.evaluate(() => window.scrollBy(0, 900));
    await page.waitForTimeout(400);
    const spill = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(spill).toBeLessThanOrEqual(0);
    // The narrowest phones still in use.
    await page.setViewportSize({ width: 320, height: 640 });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth))
      .toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("every address in the sitemap answers", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const found = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]!).pathname);
  expect(found.length).toBeGreaterThan(30);
  for (const path of found) expect((await request.get(path)).status(), path).toBe(200);
});
