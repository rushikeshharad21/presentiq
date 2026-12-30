import { useMemo } from "react";
import { readDeviceInfo } from "./deviceInfo";

export function DeviceCard() {
  const info = useMemo(() => readDeviceInfo(), []);
  const rows: [string, string][] = [
    ["CPU threads", String(info.hardwareConcurrency ?? "unknown")],
    [
      "Memory (browser estimate)",
      info.deviceMemoryGb === null ? "unknown" : `${info.deviceMemoryGb} GB`,
    ],
    ["Network", info.networkType ?? "unknown"],
    ["WebGPU available", info.webGpuAvailable ? "yes" : "no"],
    ["Multi-threading possible", info.crossOriginIsolated ? "yes" : "no"],
    ["Browser", info.userAgent],
  ];

  return (
    <section
      aria-labelledby="device-title"
      className="grid gap-3 rounded-card border border-border bg-surface p-4"
    >
      <h2 id="device-title" className="font-semibold">
        This device
      </h2>
      <dl className="grid gap-2 text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-2 gap-2">
            <dt className="text-muted">{label}</dt>
            <dd className="break-words">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
