import { z } from "zod";

const BYTES_PER_MB = 1024 * 1024;
const ALLOWED_EXTENSIONS = ["mp3", "wav", "m4a", "ogg", "opus", "webm", "aac", "flac"];

export const AUDIO_ACCEPT = [
  "audio/*",
  ...ALLOWED_EXTENSIONS.map((extension) => `.${extension}`),
].join(",");

export interface AudioFileMeta {
  name: string;
  size: number;
  type: string;
}

export type ValidationResult = { ok: true } | { ok: false; message: string };

function extensionOf(name: string): string {
  const dot = name.lastIndexOf(".");
  return dot === -1 ? "" : name.slice(dot + 1).toLowerCase();
}

function isAudioFile(file: AudioFileMeta): boolean {
  return file.type.startsWith("audio/") || ALLOWED_EXTENSIONS.includes(extensionOf(file.name));
}

function createSchema(maxBytes: number) {
  const maxMb = Math.round(maxBytes / BYTES_PER_MB);
  return z
    .object({
      name: z.string().min(1),
      size: z
        .number()
        .positive("The file is empty.")
        .max(maxBytes, `The file is larger than ${maxMb} MB.`),
      type: z.string(),
    })
    .refine(isAudioFile, { message: "Choose an audio file such as MP3, WAV, M4A or OGG." });
}

export function validateAudioFile(file: AudioFileMeta, maxBytes: number): ValidationResult {
  const result = createSchema(maxBytes).safeParse(file);
  if (result.success) {
    return { ok: true };
  }
  return { ok: false, message: result.error.issues[0]?.message ?? "This file cannot be used." };
}
