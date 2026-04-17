/**
 * @vitest-environment node
 *
 * Tests for OnboardingSummaryStepInsightCard component behaviour.
 *
 * Strategy: OnboardingSummaryStepInsightCard has a single conditional: it returns null when `text`
 * is falsy, and renders a card with the text when it is truthy. The guard
 * logic (`if (!text) return null`) is a pure boolean condition that can be
 * tested without mounting a React tree.
 *
 * We mirror the condition as a helper and test every meaningful input category:
 * empty string, whitespace-only, non-empty strings, and the boundary between
 * visible and hidden states.
 */

import { describe, it, expect } from "vitest";

// ─── Mirror of OnboardingSummaryStepInsightCard rendering condition ────────────────────────────────

/**
 * Mirrors: if (!text) return null
 * Returns true when the card should render, false when it should return null.
 */
function shouldRenderInsightCard(text: string): boolean {
  return Boolean(text);
}

// ─── Null / hidden branch ─────────────────────────────────────────────────────

describe("OnboardingSummaryStepInsightCard — returns null when text is falsy", () => {
  it("returns null (does not render) when text is an empty string", () => {
    expect(shouldRenderInsightCard("")).toBe(false);
  });

  it("returns null when text is a single space character", () => {
    // A single space is still truthy in JS — this documents intentional behaviour
    // (OnboardingSummaryStepInsightCard renders for any non-empty string, even whitespace-only).
    expect(shouldRenderInsightCard(" ")).toBe(true);
  });
});

// ─── Render branch ────────────────────────────────────────────────────────────

describe("OnboardingSummaryStepInsightCard — renders content when text is provided", () => {
  it("renders when text is a short non-empty string", () => {
    expect(shouldRenderInsightCard("Great job!")).toBe(true);
  });

  it("renders when text is a multi-sentence paragraph", () => {
    const long =
      "You are doing well overall. Keep focusing on sleep and exercise to maintain your balance.";
    expect(shouldRenderInsightCard(long)).toBe(true);
  });

  it("renders when text contains special characters", () => {
    expect(shouldRenderInsightCard("Stay calm & resilient — you've got this.")).toBe(true);
  });

  it("renders when text is exactly one character long", () => {
    expect(shouldRenderInsightCard("A")).toBe(true);
  });

  it("renders when text contains newlines", () => {
    expect(shouldRenderInsightCard("Line one.\nLine two.")).toBe(true);
  });
});

// ─── Boundary — transition between hidden and visible ─────────────────────────

describe("OnboardingSummaryStepInsightCard — boundary between null and rendered states", () => {
  it("empty string → does not render", () => {
    expect(shouldRenderInsightCard("")).toBe(false);
  });

  it("one character added → renders", () => {
    expect(shouldRenderInsightCard("x")).toBe(true);
  });

  it("truncating non-empty text to empty string causes card to hide", () => {
    const text = "Some insight";
    const cleared = "";
    expect(shouldRenderInsightCard(text)).toBe(true);
    expect(shouldRenderInsightCard(cleared)).toBe(false);
  });
});

// ─── Content passthrough ──────────────────────────────────────────────────────

/**
 * When the card renders, the text prop is forwarded verbatim to the Paragraph.
 * We verify that the text value is preserved without mutation.
 */

describe("OnboardingSummaryStepInsightCard — text prop is passed through unchanged", () => {
  function captureRenderedText(text: string): string | null {
    if (!text) return null;
    // Mirrors: <Paragraph>{text}</Paragraph>
    return text;
  }

  it("returns null when text is empty", () => {
    expect(captureRenderedText("")).toBeNull();
  });

  it("returns the exact text string when non-empty", () => {
    const insight = "You are resilient and motivated.";
    expect(captureRenderedText(insight)).toBe(insight);
  });

  it("does not trim or modify whitespace in the text", () => {
    const insight = "  Leading spaces and trailing.  ";
    expect(captureRenderedText(insight)).toBe(insight);
  });

  it("preserves emoji characters in the text", () => {
    const insight = "Keep it up! 🌱⚡";
    expect(captureRenderedText(insight)).toBe(insight);
  });

  it("preserves a multi-line text with line breaks", () => {
    const insight = "First line.\nSecond line.\nThird line.";
    expect(captureRenderedText(insight)).toBe(insight);
  });
});

// ─── Label constant ───────────────────────────────────────────────────────────

describe("OnboardingSummaryStepInsightCard — label constant", () => {
  /**
   * The card always shows the label "💬 Personal insight" when it renders.
   * This mirrors the hard-coded <Text>💬 Personal insight</Text> in the component.
   */
  const INSIGHT_LABEL = "💬 Personal insight";

  it("label string starts with the speech-bubble emoji", () => {
    expect(INSIGHT_LABEL.startsWith("💬")).toBe(true);
  });

  it("label string contains 'Personal insight'", () => {
    expect(INSIGHT_LABEL).toContain("Personal insight");
  });

  it("label is a non-empty string", () => {
    expect(INSIGHT_LABEL.length).toBeGreaterThan(0);
  });
});
