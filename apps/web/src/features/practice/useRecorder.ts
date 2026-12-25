import { useCallback, useEffect, useRef, useState } from "react";
import { config } from "../../shared/config/config";
import { AudioInputError, decodeToMono16k, type DecodedAudio } from "./audio/decodeAudio";
import { startLevelMeter } from "./audio/levelMeter";
import { describeMicError, UNSUPPORTED_MESSAGE } from "./audio/micErrors";
import { pickMimeType } from "./audio/recorderMime";
import { startTimer } from "./audio/timer";

const STOP_GRACE_SECONDS = 2;

export type RecorderState =
  | { status: "idle" }
  | { status: "requesting" }
  | { status: "recording" }
  | { status: "processing" }
  | { status: "ready"; audio: DecodedAudio }
  | { status: "error"; message: string };

interface ActiveSession {
  recorder: MediaRecorder;
  release: () => void;
}

function isRecordingSupported(): boolean {
  return typeof MediaRecorder !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia);
}

function stopTracks(stream: MediaStream): void {
  stream.getTracks().forEach((track) => track.stop());
}

function describeProcessingError(error: unknown): string {
  return error instanceof AudioInputError ? error.message : "The recording could not be processed.";
}

export function useRecorder() {
  const [state, setState] = useState<RecorderState>({ status: "idle" });
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [level, setLevel] = useState(0);
  const sessionRef = useRef<ActiveSession | null>(null);
  const mountedRef = useRef(true);

  const publish = useCallback((next: RecorderState) => {
    if (mountedRef.current) {
      setState(next);
    }
  }, []);

  const finishRecording = useCallback(
    async (chunks: Blob[], mimeType: string) => {
      publish({ status: "processing" });
      const blob = new Blob(chunks, { type: mimeType });
      if (blob.size === 0) {
        publish({
          status: "error",
          message: "No audio was captured. Check your microphone and try again.",
        });
        return;
      }
      try {
        const file = new File([blob], "recording", { type: mimeType });
        const audio = await decodeToMono16k(file, config.audio.maxSeconds + STOP_GRACE_SECONDS);
        publish({ status: "ready", audio });
      } catch (error) {
        publish({ status: "error", message: describeProcessingError(error) });
      }
    },
    [publish],
  );

  const start = useCallback(async () => {
    if (sessionRef.current) {
      return;
    }
    if (!isRecordingSupported()) {
      publish({ status: "error", message: UNSUPPORTED_MESSAGE });
      return;
    }

    publish({ status: "requesting" });
    setElapsedSeconds(0);
    setLevel(0);

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (error) {
      publish({ status: "error", message: describeMicError(error) });
      return;
    }

    const chunks: Blob[] = [];
    const mimeType = pickMimeType((type) => MediaRecorder.isTypeSupported(type));
    const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
    const stopMeter = startLevelMeter(stream, setLevel);
    const stopTimer = startTimer((seconds) => setElapsedSeconds(Math.floor(seconds)));

    const release = () => {
      stopMeter();
      stopTimer();
      stopTracks(stream);
      sessionRef.current = null;
      setLevel(0);
    };

    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        chunks.push(event.data);
      }
    };
    recorder.onstop = () => {
      release();
      void finishRecording(chunks, recorder.mimeType);
    };

    sessionRef.current = { recorder, release };
    recorder.start();
    publish({ status: "recording" });
  }, [finishRecording, publish]);

  const stop = useCallback(() => {
    const session = sessionRef.current;
    if (session && session.recorder.state === "recording") {
      session.recorder.stop();
    }
  }, []);

  useEffect(() => {
    if (state.status === "recording" && elapsedSeconds >= config.audio.maxSeconds) {
      stop();
    }
  }, [elapsedSeconds, state.status, stop]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      const session = sessionRef.current;
      if (session) {
        session.recorder.onstop = null;
        if (session.recorder.state !== "inactive") {
          session.recorder.stop();
        }
        session.release();
      }
    };
  }, []);

  return { state, elapsedSeconds, level, start, stop };
}
