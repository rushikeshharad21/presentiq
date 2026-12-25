import { expect, test } from "@playwright/test";
import { installBlockedMicrophone, installFakeMicrophone } from "./support/fakeMicrophone";

test("recording shows a running timer and ends with a ready recording", async ({ page }) => {
  await installFakeMicrophone(page);
  await page.goto("/practice");
  await page.getByRole("button", { name: "Start recording" }).click();
  await expect(page.getByRole("button", { name: "Stop recording" })).toBeVisible();
  await expect(page.getByRole("timer")).toHaveText(/0:0[1-9]/);
  await page.getByRole("button", { name: "Stop recording" }).click();
  await expect(page.getByText(/Recording ready\. Length 0:0\d\./)).toBeVisible();
});

test("a blocked microphone shows a clear message and allows another try", async ({ page }) => {
  await installBlockedMicrophone(page);
  await page.goto("/practice");
  await page.getByRole("button", { name: "Start recording" }).click();
  await expect(page.getByRole("alert")).toContainText("blocked");
  await expect(page.getByRole("button", { name: "Start recording" })).toBeEnabled();
});
