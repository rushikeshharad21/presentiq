import { expect, test } from "@playwright/test";
import { createWav } from "./support/wav";

test("audio metrics report the pause in an uploaded take", async ({ page }) => {
  await page.goto("/practice");
  await page.getByLabel("Upload a practice recording").setInputFiles({
    name: "paused-talk.wav",
    mimeType: "audio/wav",
    buffer: createWav([
      { seconds: 4, audible: true },
      { seconds: 2, audible: false },
      { seconds: 6, audible: true },
    ]),
  });

  const panel = page.getByRole("region", { name: "Audio metrics" });
  await expect(panel).toContainText(/Pauses over 0\.5 s\s*1\b/);
  await expect(panel).toContainText(/Longest pause\s*(1\.9|2\.0|2\.1) s/);
});
