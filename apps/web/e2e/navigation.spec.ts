import { expect, test } from "@playwright/test";

test("start practice link opens the practice page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Start practice" }).click();
  await expect(page).toHaveURL(/\/practice$/);
  await expect(page.getByRole("heading", { name: "Practice", exact: true })).toBeVisible();
});

test("a practice link typed directly into the address bar still loads", async ({ page }) => {
  await page.goto("/practice");
  await expect(page.getByRole("heading", { name: "Practice", exact: true })).toBeVisible();
});

test("an unknown address shows the not found page", async ({ page }) => {
  await page.goto("/does-not-exist");
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});
