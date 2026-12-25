import { expect, test } from "@playwright/test";

test("recording shows a running timer and ends with a ready recording", async ({ page }) => {
  await page.goto("/practice");
  await page.getByRole("button", { name: "Start recording" }).click();
  await expect(page.getByRole("button", { name: "Stop recording" })).toBeVisible();
  await expect(page.getByRole("timer")).toHaveText(/0:0[1-9]/);
  await page.getByRole("button", { name: "Stop recording" }).click();
  await expect(page.getByText(/Recording ready\. Length 0:0\d\./)).toBeVisible();
});
