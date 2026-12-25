const MESSAGES: Record<string, string> = {
  NotAllowedError:
    "Microphone access was blocked. Allow it in your browser's site settings and try again.",
  NotFoundError: "No microphone was found on this device.",
  NotReadableError: "The microphone is being used by another app. Close it and try again.",
};

const FALLBACK_MESSAGE = "The microphone could not be started.";

export const UNSUPPORTED_MESSAGE =
  "Recording is not available here. It needs a secure (https) connection and a supported browser. You can upload a file instead.";

export function describeMicError(error: unknown): string {
  if (error instanceof DOMException) {
    return MESSAGES[error.name] ?? FALLBACK_MESSAGE;
  }
  return FALLBACK_MESSAGE;
}
