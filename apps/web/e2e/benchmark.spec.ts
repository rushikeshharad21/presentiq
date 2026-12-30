import { expect, test } from "@playwright/test";
import { metricValue } from "./support/metricValue";
import { createWav } from "./support/wav";

test("the benchmark page loads a model, transcribes a take and reports measurements", async ({
  page,
}) => {
  await page.goto("/benchmark");
  await page.getByRole("button", { name: "Load model" }).click();
  await expect(page.getByText(/Model ready/)).toBeVisible();

  await page.getByLabel("Audio file").setInputFiles({
    name: "talk.wav",
    mimeType: "audio/wav",
    buffer: createWav([
      { seconds: 4, audible: true },
      { seconds: 2, audible: false },
      { seconds: 4, audible: true },
    ]),
  });
  await page.getByRole("button", { name: "Transcribe and measure" }).click();

  const result = page.getByRole("region", { name: "Result for talk.wav" });
  await expect(result).toBeVisible();
  await expect(metricValue(result, "Words")).toHaveText("20");
  await expect(metricValue(result, "Hesitations found")).toHaveText("3");
  await expect(metricValue(result, "Discourse markers found")).toHaveText("2");
  await expect(metricValue(result, "Pauses from audio")).toHaveText("1");
  await expect(metricValue(result, "Pauses from word gaps")).toHaveText("0");
});

test("the transcribe button stays disabled until a model is loaded", async ({ page }) => {
  await page.goto("/benchmark");
  await expect(page.getByRole("button", { name: "Transcribe and measure" })).toBeDisabled();
});
