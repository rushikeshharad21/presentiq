import { z } from "zod";

const BYTES_PER_MB = 1024 * 1024;

const envSchema = z
  .object({
    VITE_API_BASE_PATH: z.string().startsWith("/"),
    VITE_MIN_AUDIO_SECONDS: z.coerce.number().int().positive(),
    VITE_MAX_AUDIO_SECONDS: z.coerce.number().int().positive(),
    VITE_MAX_UPLOAD_MB: z.coerce.number().positive(),
    VITE_WHISPER_MODEL_ID: z.string().min(1),
    VITE_ENABLE_AI_FEEDBACK: z.enum(["true", "false"]),

    VITE_FAKE_SPEECH: z.enum(["true", "false"]).default("false"),
  })
  .refine((env) => env.VITE_MIN_AUDIO_SECONDS < env.VITE_MAX_AUDIO_SECONDS, {
    message: "must be smaller than VITE_MAX_AUDIO_SECONDS",
    path: ["VITE_MIN_AUDIO_SECONDS"],
  });

export interface AppConfig {
  api: { basePath: string };
  audio: { minSeconds: number; maxSeconds: number; maxUploadBytes: number };
  whisper: { modelId: string };
  features: { aiFeedback: boolean; fakeSpeech: boolean };
}

function formatIssues(error: z.ZodError): string {
  return error.issues
    .map((issue) => `  ${issue.path.map(String).join(".")}: ${issue.message}`)
    .join("\n");
}

export function parseEnv(source: Record<string, unknown>): AppConfig {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    throw new Error(
      `Invalid environment configuration:\n${formatIssues(result.error)}\n` +
        "Copy .env.example to .env.local and fix the values listed above.",
    );
  }
  const env = result.data;
  return {
    api: { basePath: env.VITE_API_BASE_PATH },
    audio: {
      minSeconds: env.VITE_MIN_AUDIO_SECONDS,
      maxSeconds: env.VITE_MAX_AUDIO_SECONDS,
      maxUploadBytes: env.VITE_MAX_UPLOAD_MB * BYTES_PER_MB,
    },
    whisper: { modelId: env.VITE_WHISPER_MODEL_ID },
    features: {
      aiFeedback: env.VITE_ENABLE_AI_FEEDBACK === "true",
      fakeSpeech: env.VITE_FAKE_SPEECH === "true",
    },
  };
}
