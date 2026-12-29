type AnalyticsValue = string | number | boolean | undefined;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(event: string, params: Record<string, AnalyticsValue> = {}): void {
  if (typeof window === "undefined") return;
  const detail = { event, ...params, timestamp: new Date().toISOString() };
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(detail);
  window.dispatchEvent(new CustomEvent("navora:analytics", { detail }));
}
