import { useCallback, useRef, useState } from "react";
import { config } from "../../shared/config/config";
import { AudioInputError, decodeToMono16k, type DecodedAudio } from "./audio/decodeAudio";
import { validateAudioFile } from "./audio/validateAudioFile";

export type UploadState =
  | { status: "idle" }
  | { status: "decoding"; fileName: string }
  | { status: "ready"; fileName: string; audio: DecodedAudio }
  | { status: "error"; message: string };

function describeError(error: unknown): string {
  if (error instanceof AudioInputError) {
    return error.message;
  }
  return "Something went wrong while reading the file. Please try another one.";
}

export function useAudioUpload() {
  const [state, setState] = useState<UploadState>({ status: "idle" });
  const latestRequest = useRef(0);

  const selectFile = useCallback(async (file: File) => {
    latestRequest.current += 1;
    const requestId = latestRequest.current;
    const isCurrent = () => latestRequest.current === requestId;

    const check = validateAudioFile(file, config.audio.maxUploadBytes);
    if (!check.ok) {
      setState({ status: "error", message: check.message });
      return;
    }

    setState({ status: "decoding", fileName: file.name });
    try {
      const audio = await decodeToMono16k(file, config.audio.maxSeconds);
      if (isCurrent()) {
        setState({ status: "ready", fileName: file.name, audio });
      }
    } catch (error) {
      if (isCurrent()) {
        setState({ status: "error", message: describeError(error) });
      }
    }
  }, []);

  return { state, selectFile };
}
