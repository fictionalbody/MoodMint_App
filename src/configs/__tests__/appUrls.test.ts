/**
 * @vitest-environment node
 *
 * Tests for APP_URLS config — verifies that all route constants have the
 * expected string values, including the newly-added terms and privacy routes.
 */

import { describe, it, expect } from "vitest";
import { APP_URLS } from "@/configs";

describe("APP_URLS — terms and privacy routes", () => {
  it("terms route equals '/terms'", () => {
    expect(APP_URLS.terms).toBe("/terms");
  });

  it("privacy route equals '/privacy'", () => {
    expect(APP_URLS.privacy).toBe("/privacy");
  });

  it("terms route starts with '/'", () => {
    expect(APP_URLS.terms.startsWith("/")).toBe(true);
  });

  it("privacy route starts with '/'", () => {
    expect(APP_URLS.privacy.startsWith("/")).toBe(true);
  });

  it("terms and privacy routes are distinct", () => {
    expect(APP_URLS.terms).not.toBe(APP_URLS.privacy);
  });
});

describe("APP_URLS — existing routes unaffected", () => {
  it("index route equals '/'", () => {
    expect(APP_URLS.index).toBe("/");
  });

  it("onboarding route equals '/onboarding'", () => {
    expect(APP_URLS.onboarding).toBe("/onboarding");
  });

  it("login route equals '/login'", () => {
    expect(APP_URLS.login).toBe("/login");
  });

  it("today route equals '/today'", () => {
    expect(APP_URLS.today).toBe("/today");
  });
});

describe("APP_URLS — structural invariants", () => {
  it("contains at least 10 route entries", () => {
    expect(Object.keys(APP_URLS).length).toBeGreaterThanOrEqual(10);
  });

  it("every route value is a non-empty string", () => {
    Object.values(APP_URLS).forEach((url) => {
      expect(typeof url).toBe("string");
      expect(url.length).toBeGreaterThan(0);
    });
  });

  it("all route values start with '/'", () => {
    Object.values(APP_URLS).forEach((url) => {
      expect(url.startsWith("/")).toBe(true);
    });
  });

  it("no route value contains whitespace", () => {
    Object.values(APP_URLS).forEach((url) => {
      expect(/\s/.test(url)).toBe(false);
    });
  });
});
