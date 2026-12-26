import type { DecodedAudio } from "../audio/decodeAudio";

export type TakeSource = "recording" | "upload";

export interface Take {
  id: string;
  source: TakeSource;
  label: string;
  audio: DecodedAudio;
}

export type TakeInput = Omit<Take, "id">;
