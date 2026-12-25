import { expect, test } from "@playwright/test";

const SAMPLE_RATE = 8000;
const BITS_PER_SAMPLE = 16;
const BYTES_PER_SAMPLE = BITS_PER_SAMPLE / 8;
const HEADER_BYTES = 44;

function createSilentWav(seconds: number): Buffer {
  const dataBytes = seconds * SAMPLE_RATE * BYTES_PER_SAMPLE;
  const buffer = Buffer.alloc(HEADER_BYTES + dataBytes);
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataBytes, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * BYTES_PER_SAMPLE, 28);
  buffer.writeUInt16LE(BYTES_PER_SAMPLE, 32);
  buffer.writeUInt16LE(BITS_PER_SAMPLE, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataBytes, 40);
  return buffer;
}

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
