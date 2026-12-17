import { describe, expect, it } from "vitest";
import { COUNTRIES } from "./studyAbroad.js";

const MAX_AGE_DAYS = 120;

describe("country data", () => {
  it.each(COUNTRIES.map((c) => [c.id, c] as const))(
    "%s has an official HTTPS source and a check within 120 days",
    (_id, c) => {
      expect(c.sourceUrl).toMatch(/^https:\/\//);
      const ageDays = (Date.now() - Date.parse(c.lastVerified)) / 86_400_000;
      expect(Number.isNaN(ageDays)).toBe(false);
      expect(ageDays).toBeGreaterThanOrEqual(0);
      expect(ageDays).toBeLessThan(MAX_AGE_DAYS);
    },
  );
});
