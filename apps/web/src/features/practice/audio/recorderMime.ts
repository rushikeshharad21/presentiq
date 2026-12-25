const CANDIDATE_TYPES = [
  "audio/webm;codecs=opus",
  "audio/webm",
  "audio/mp4",
  "audio/ogg;codecs=opus",
];

export function pickMimeType(isSupported: (type: string) => boolean): string | null {
  return CANDIDATE_TYPES.find(isSupported) ?? null;
}
