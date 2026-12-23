import { expect, test } from "@playwright/test";

const MIN_TOUCH_TARGET_PX = 44;

test("home page shows the product name and the configured recording limit", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "PresentIQ" })).toBeVisible();
  await expect(page.getByText("Maximum recording length: 10 minutes")).toBeVisible();
});

test("primary button meets the touch target size", async ({ page }) => {
  await page.goto("/");
  const box = await page.getByRole("button", { name: "Start practice" }).boundingBox();
  expect(box).not.toBeNull();
  expect(box?.height ?? 0).toBeGreaterThanOrEqual(MIN_TOUCH_TARGET_PX);
  expect(box?.width ?? 0).toBeGreaterThanOrEqual(MIN_TOUCH_TARGET_PX);
});

test("page does not scroll sideways", async ({ page }) => {
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});
