import type { Locator } from "@playwright/test";

export function metricValue(scope: Locator, label: string): Locator {
  return scope.getByText(label, { exact: true }).locator("xpath=following-sibling::dd");
}
