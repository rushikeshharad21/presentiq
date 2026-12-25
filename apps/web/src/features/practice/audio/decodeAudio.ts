export const TARGET_SAMPLE_RATE = 16000;

export class AudioInputError extends Error {}

export interface DecodedAudio {
  samples: Float32Array;
  durationSeconds: number;
}

async function decodeBuffer(file: File): Promise<AudioBuffer> {
  const context = new AudioContext();
  try {
    return await context.decodeAudioData(await file.arrayBuffer());
  } catch (error) {
    throw new AudioInputError(
      `${file.name} could not be read by this browser. Try an MP3, WAV or M4A file.`,
      { cause: error },
    );
  } finally {
    await context.close();
  }
}

async function resampleToMono(buffer: AudioBuffer): Promise<Float32Array> {
  const frameCount = Math.ceil(buffer.duration * TARGET_SAMPLE_RATE);
  const offline = new OfflineAudioContext(1, frameCount, TARGET_SAMPLE_RATE);
  const source = offline.createBufferSource();
  source.buffer = buffer;
  source.connect(offline.destination);
  source.start();
  const rendered = await offline.startRendering();
  return rendered.getChannelData(0).slice();
}

export async function decodeToMono16k(file: File, maxSeconds: number): Promise<DecodedAudio> {
  const buffer = await decodeBuffer(file);
  if (buffer.duration > maxSeconds) {
    throw new AudioInputError(`${file.name} is longer than ${maxSeconds / 60} minutes.`);
  }
  return { samples: await resampleToMono(buffer), durationSeconds: buffer.duration };
}
