import { expect, test } from "@playwright/test";
import { createSilentWav } from "./support/wav";

test("a valid recording shows its name and length", async ({ page }) => {
  await page.goto("/practice");
  await page.getByLabel("Upload a practice recording").setInputFiles({
    name: "talk.wav",
    mimeType: "audio/wav",
    buffer: createSilentWav(5),
  });
  await expect(page.getByText("talk.wav is ready. Length 0:05.")).toBeVisible();
});

test("a file that is not audio shows an error", async ({ page }) => {
  await page.goto("/practice");
  await page.getByLabel("Upload a practice recording").setInputFiles({
    name: "notes.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("hello"),
  });
  await expect(page.getByRole("alert")).toContainText("Choose an audio file");
});
