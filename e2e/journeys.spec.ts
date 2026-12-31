import { expect, test } from "@playwright/test";

test("the main navigation reaches the notes", async ({ page, isMobile }) => {
  // WebKit on CI has no graphics card and draws about one frame a second.
  test.slow();
  await page.goto("/");
  // A click before the page has come alive is lost on a slow machine.
  await page.waitForLoadState("networkidle");
  if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
  const nav = isMobile ? page.getByRole("dialog") : page.getByRole("navigation", { name: "Main" });
  await nav.getByRole("link", { name: "Notes" }).click();
  await expect(page).toHaveURL(/\/notes$/, { timeout: 30_000 });
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("an unfinished enquiry is still there after leaving", async ({ page }) => {
  await page.goto("/contact");
  await page.locator('input[name="name"]').fill("Test Visitor");
  await page.locator('input[name="email"]').fill("visitor@example.com");
  // Give the draft a moment to be written before the page goes.
  await expect
    .poll(() => page.evaluate(() => sessionStorage.getItem("neurodx:contact-draft")))
    .toContain("visitor@example.com");
  await page.goto("/about");
  await page.goto("/contact");
  await expect(page.locator('input[name="name"]')).toHaveValue("Test Visitor");
});

test("the form does not advance with nothing in it", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.locator('[aria-invalid="true"]').first()).toBeVisible();
});

test("the keyboard can skip to the content", async ({ page, browserName, isMobile }) => {
  // Safari only tabs to links when the visitor has asked it to; phones have no Tab key.
  test.skip(isMobile || browserName === "webkit");
  await page.goto("/about");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
});

test("sliders can be worked from the keyboard", async ({ page }) => {
  await page.goto("/process/data");
  const second = page.getByRole("button", { name: /Remove identifying information/ });
  await second.focus();
  await page.keyboard.press("Enter");
  await expect(second).toHaveAttribute("aria-pressed", "true");
});

test("reduced motion leaves the process stages scrollable by hand", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/process");
  const last = page.getByRole("heading", { name: "Write and release" }).first();
  await last.scrollIntoViewIfNeeded();
  await expect(last).toBeInViewport();
});
