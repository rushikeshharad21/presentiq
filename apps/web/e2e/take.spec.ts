import { expect, test } from "@playwright/test";
import { createSilentWav } from "./support/wav";

const DECODE_TIMEOUT_MS = 15_000;

test("an uploaded take is summarised with quality warnings and can be discarded", async ({
  page,
}) => {
  await page.goto("/practice");
  await page.getByLabel("Upload a practice recording").setInputFiles({
    name: "short-silent.wav",
    mimeType: "audio/wav",
    buffer: createSilentWav(5),
  });

  await expect(page.getByRole("heading", { name: "Current take" })).toBeVisible({
    timeout: DECODE_TIMEOUT_MS,
  });
  await expect(
    page.getByText("This take is shorter than 10 seconds.", { exact: false }),
  ).toBeVisible();
  await expect(page.getByText("This take is very quiet.", { exact: false })).toBeVisible();

  await page.getByRole("button", { name: "Discard take" }).click();
  await expect(page.getByRole("heading", { name: "Current take" })).toHaveCount(0);
  await expect(page.getByText("No file chosen yet.")).toBeVisible();
});
