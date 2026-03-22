import type { UtmParams } from "../types/funnel.types";

const UTM_KEYS: (keyof UtmParams)[] = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
];

/**
 * Parse UTM parameters from a URL search string.
 * Returns only non-empty values.
 *
 * @example
 * parseUtmParams("?utm_source=google&utm_medium=cpc")
 * // → { utm_source: "google", utm_medium: "cpc" }
 */
export function parseUtmParams(search: string): UtmParams {
  const params = new URLSearchParams(search);
  const utm: UtmParams = {};

  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) {
      utm[key] = value;
    }
  }

  return utm;
}

/** Check if utm object has any values */
export function hasUtmParams(utm: UtmParams): boolean {
  return Object.values(utm).some(Boolean);
}
