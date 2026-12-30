import type { DeviceInfo } from "./types";

interface NavigatorExtras {
  deviceMemory?: number;
  connection?: { effectiveType?: string };
}

export function readDeviceInfo(): DeviceInfo {
  const extras = navigator as Navigator & NavigatorExtras;
  return {
    userAgent: navigator.userAgent,
    hardwareConcurrency: navigator.hardwareConcurrency ?? null,
    deviceMemoryGb: extras.deviceMemory ?? null,
    networkType: extras.connection?.effectiveType ?? null,
    webGpuAvailable: "gpu" in navigator,
    crossOriginIsolated: self.crossOriginIsolated,
  };
}
