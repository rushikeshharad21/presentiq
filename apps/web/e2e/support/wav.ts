const SAMPLE_RATE = 8000;
const BITS_PER_SAMPLE = 16;
const BYTES_PER_SAMPLE = BITS_PER_SAMPLE / 8;
const HEADER_BYTES = 44;
const TONE_HZ = 440;
const TONE_AMPLITUDE = 0.3;
const MAX_SAMPLE = 32767;

export interface WavSegment {
  seconds: number;
  audible: boolean;
}

function writeHeader(buffer: Buffer, dataBytes: number): void {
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
}

export function createWav(segments: readonly WavSegment[]): Buffer {
  const totalSamples = segments.reduce(
    (total, segment) => total + segment.seconds * SAMPLE_RATE,
    0,
  );
  const dataBytes = totalSamples * BYTES_PER_SAMPLE;
  const buffer = Buffer.alloc(HEADER_BYTES + dataBytes);
  writeHeader(buffer, dataBytes);

  let sampleIndex = 0;
  for (const segment of segments) {
    const count = segment.seconds * SAMPLE_RATE;
    for (let offset = 0; offset < count; offset += 1) {
      const value = segment.audible
        ? Math.round(
            Math.sin((2 * Math.PI * TONE_HZ * offset) / SAMPLE_RATE) * TONE_AMPLITUDE * MAX_SAMPLE,
          )
        : 0;
      buffer.writeInt16LE(value, HEADER_BYTES + sampleIndex * BYTES_PER_SAMPLE);
      sampleIndex += 1;
    }
  }
  return buffer;
}

export function createSilentWav(seconds: number): Buffer {
  return createWav([{ seconds, audible: false }]);
}
