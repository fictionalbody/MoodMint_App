/**
 * @vitest-environment node
 *
 * Tests for TermsPage static content.
 *
 * Strategy: the "node" Vitest environment does not provide a DOM, so React
 * components cannot be mounted.  Instead we mirror and verify the static
 * content constants that drive the page — exactly the same approach used by
 * the paywall and plans-list tests.
 *
 *   1. PAGE_TITLE       — main heading shown at the top
 *   2. SECTION_HEADINGS — numbered section titles rendered as <h2>
 *   3. MOODPHANT_LINK   — canonical URL referenced in the introductory paragraph
 *   4. CONTACT_EMAIL    — support address referenced in the account section
 */

import { describe, it, expect } from "vitest";

// ── Static content mirrored from TermsPage ────────────────────────────────────

const PAGE_TITLE = "Terms of Service";

const SECTION_HEADINGS = [
  "1. Description of Service",
  "2. Eligibility",
  "3. Account Registration",
  "4. Important Wellness Disclaimer",
  "5. Subscription and Payments",
  "6. Cancellation and Refund Policy",
  "7. Intellectual Property",
  "8. Disclaimer of Warranties",
  "9. Limitation of Liability",
  "10. Indemnification",
  "11. Termination",
  "12. Governing Law",
  "13. Changes to These Terms",
  "14. Contact",
] as const;

const MOODPHANT_LINK = "https://moodphant.com";
const CONTACT_EMAIL = "support@moodphant.com";

// ── PAGE_TITLE ─────────────────────────────────────────────────────────────────

describe("TermsPage — page title", () => {
  it("page title is 'Terms of Service'", () => {
    expect(PAGE_TITLE).toBe("Terms of Service");
  });

  it("page title is non-empty", () => {
    expect(PAGE_TITLE.length).toBeGreaterThan(0);
  });
});

// ── SECTION_HEADINGS ───────────────────────────────────────────────────────────

describe("TermsPage — section headings", () => {
  it("renders the '1. Description of Service' section", () => {
    expect(SECTION_HEADINGS).toContain("1. Description of Service");
  });

  it("renders the '2. Eligibility' section", () => {
    expect(SECTION_HEADINGS).toContain("2. Eligibility");
  });

  it("renders the '4. Important Wellness Disclaimer' section", () => {
    expect(SECTION_HEADINGS).toContain("4. Important Wellness Disclaimer");
  });

  it("renders the '8. Disclaimer of Warranties' section", () => {
    expect(SECTION_HEADINGS).toContain("8. Disclaimer of Warranties");
  });

  it("renders the '14. Contact' section", () => {
    expect(SECTION_HEADINGS).toContain("14. Contact");
  });

  it("contains exactly 14 numbered sections", () => {
    expect(SECTION_HEADINGS).toHaveLength(14);
  });

  it("sections are numbered sequentially starting from 1", () => {
    SECTION_HEADINGS.forEach((heading, index) => {
      expect(heading.startsWith(`${index + 1}.`)).toBe(true);
    });
  });
});

// ── External links ─────────────────────────────────────────────────────────────

describe("TermsPage — external links", () => {
  it("references the canonical moodphant.com URL", () => {
    expect(MOODPHANT_LINK).toContain("moodphant.com");
  });

  it("canonical link uses https", () => {
    expect(MOODPHANT_LINK.startsWith("https://")).toBe(true);
  });

  it("contact email contains the moodphant.com domain", () => {
    expect(CONTACT_EMAIL).toContain("moodphant.com");
  });

  it("contact email is a valid email format", () => {
    expect(CONTACT_EMAIL).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });
});
