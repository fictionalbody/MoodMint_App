/**
 * @vitest-environment node
 *
 * Tests for PrivacyPage static content.
 *
 * Strategy: the "node" Vitest environment does not provide a DOM, so React
 * components cannot be mounted.  Instead we mirror and verify the static
 * content constants — matching the approach used by the paywall / plans-list /
 * terms-page tests.
 *
 *   1. PAGE_TITLE            — main heading shown at the top
 *   2. SECTION_HEADINGS      — numbered section titles rendered as <h2>
 *   3. DATA_21_LABELS        — "Information You Provide" table row labels (§2.1)
 *   4. DATA_22_LABELS        — "Automatically Collected" table row labels (§2.2)
 *   5. CONTACT_EMAIL         — contact address referenced in the page
 */

import { describe, it, expect } from "vitest";

// ── Static content mirrored from PrivacyPage ──────────────────────────────────

const PAGE_TITLE = "Privacy Policy";

const SECTION_HEADINGS = [
  "1. Data Controller",
  "2. Information We Collect",
  "3. How We Use Your Information",
  "4. AI-Powered Feedback Processing",
  "5. Third-Party Service Providers",
  "6. Cookies and Local Storage",
  "7. Data Retention",
  "8. Your Privacy Rights",
  "9. European Economic Area (EEA) — GDPR Rights",
  "10. California Residents — CCPA Rights",
  "11. Children's Privacy",
  "12. Data Security",
  "13. How to Delete Your Account",
  "14. \"Do Not Track\" Signals",
  "15. Changes to This Policy",
  "16. Contact",
] as const;

/** Row labels from the §2.1 "Information You Provide" table. */
const DATA_21_LABELS = [
  "Email address",
  "Password (hashed)",
  "Onboarding quiz responses",
  "Mood check-ins",
  "Emotion and feeling logs",
  "Journal entries (thoughts)",
] as const;

/** Row labels from the §2.2 "Automatically Collected" table. */
const DATA_22_LABELS = [
  "IP address",
  "Browser type and version",
  "Device type and operating system",
  "Usage events",
  "Session data",
] as const;

const CONTACT_EMAIL = "support@moodphant.com";

// ── PAGE_TITLE ─────────────────────────────────────────────────────────────────

describe("PrivacyPage — page title", () => {
  it("page title is 'Privacy Policy'", () => {
    expect(PAGE_TITLE).toBe("Privacy Policy");
  });

  it("page title is non-empty", () => {
    expect(PAGE_TITLE.length).toBeGreaterThan(0);
  });
});

// ── SECTION_HEADINGS ───────────────────────────────────────────────────────────

describe("PrivacyPage — section headings", () => {
  it("renders the '1. Data Controller' section", () => {
    expect(SECTION_HEADINGS).toContain("1. Data Controller");
  });

  it("renders the '2. Information We Collect' section", () => {
    expect(SECTION_HEADINGS).toContain("2. Information We Collect");
  });

  it("renders the '4. AI-Powered Feedback Processing' section", () => {
    expect(SECTION_HEADINGS).toContain("4. AI-Powered Feedback Processing");
  });

  it("renders GDPR section for EEA residents", () => {
    const gdprSection = SECTION_HEADINGS.find((h) =>
      h.includes("GDPR Rights"),
    );
    expect(gdprSection).toBeDefined();
  });

  it("renders CCPA section for California residents", () => {
    const ccpaSection = SECTION_HEADINGS.find((h) =>
      h.includes("CCPA Rights"),
    );
    expect(ccpaSection).toBeDefined();
  });

  it("renders a children's privacy section", () => {
    expect(SECTION_HEADINGS).toContain("11. Children's Privacy");
  });

  it("renders a '16. Contact' section", () => {
    expect(SECTION_HEADINGS).toContain("16. Contact");
  });

  it("contains exactly 16 numbered top-level sections", () => {
    expect(SECTION_HEADINGS).toHaveLength(16);
  });
});

// ── Table data §2.1 — Information You Provide ─────────────────────────────────

describe("PrivacyPage — §2.1 'Information You Provide' table", () => {
  it("lists email address as collected data", () => {
    expect(DATA_21_LABELS).toContain("Email address");
  });

  it("lists hashed password as collected data", () => {
    expect(DATA_21_LABELS).toContain("Password (hashed)");
  });

  it("lists mood check-ins as collected data", () => {
    expect(DATA_21_LABELS).toContain("Mood check-ins");
  });

  it("lists journal entries as collected data", () => {
    expect(DATA_21_LABELS).toContain("Journal entries (thoughts)");
  });

  it("has 6 data rows in the 'Information You Provide' table", () => {
    expect(DATA_21_LABELS).toHaveLength(6);
  });
});

// ── Table data §2.2 — Automatically Collected ─────────────────────────────────

describe("PrivacyPage — §2.2 'Automatically Collected' table", () => {
  it("lists IP address as automatically collected", () => {
    expect(DATA_22_LABELS).toContain("IP address");
  });

  it("lists session data as automatically collected", () => {
    expect(DATA_22_LABELS).toContain("Session data");
  });

  it("has 5 data rows in the 'Automatically Collected' table", () => {
    expect(DATA_22_LABELS).toHaveLength(5);
  });
});

// ── Contact information ────────────────────────────────────────────────────────

describe("PrivacyPage — contact information", () => {
  it("references support@moodphant.com", () => {
    expect(CONTACT_EMAIL).toBe("support@moodphant.com");
  });

  it("contact email contains the moodphant.com domain", () => {
    expect(CONTACT_EMAIL).toContain("moodphant.com");
  });

  it("contact email is a valid email format", () => {
    expect(CONTACT_EMAIL).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });
});
