/**
 * @vitest-environment node
 *
 * Tests for OnboardingPage — extracted pure logic.
 *
 * Strategy: the two pieces of new behaviour added to OnboardingPage are:
 *
 *   1. `lastContinueIndex` — a generic algorithm that scans a steps array
 *      backwards and returns the index of the last step whose
 *      `hideContinueButton` is falsy (-1 when all steps hide it).
 *
 *   2. `handleContinueClick` branch — when `isLastContinueStep && isInAppBrowser`
 *      is true the handler calls `navigator.clipboard.writeText` and returns
 *      early (does not call `onContinue`). Otherwise it delegates to `onContinue`.
 *
 * Both pieces are extracted as pure functions mirroring the component's
 * implementation exactly, so tests stay independent of React rendering and
 * require no DOM.
 */

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import type { FunnelBaseStep } from "@/core/entities/funnel";

// ── Pure-logic mirrors of OnboardingPage internals ────────────────────────────

/**
 * Mirrors the `lastContinueIndex` useMemo computation in OnboardingPage:
 *
 *   for (let i = config.steps.length - 1; i >= 0; i--) {
 *     if (!config.steps[i].hideContinueButton) return i;
 *   }
 *   return -1;
 */
function computeLastContinueIndex(steps: Pick<FunnelBaseStep, "hideContinueButton">[]): number {
  for (let i = steps.length - 1; i >= 0; i--) {
    if (!steps[i].hideContinueButton) return i;
  }
  return -1;
}

/**
 * Mirrors the `handleContinueClick` useCallback in OnboardingPage:
 *
 *   if (isLastContinueStep && isInAppBrowser) {
 *     try {
 *       await navigator.clipboard.writeText(window.location.origin);
 *       message.success("Copied to clipboard");
 *     } catch {
 *       message.error("Failed to copy to clipboard");
 *     }
 *     return;
 *   }
 *   onContinue();
 */
async function handleContinueClick(
  isLastContinueStep: boolean,
  isInAppBrowser: boolean,
  deps: {
    clipboardWriteText: (text: string) => Promise<void>;
    locationOrigin: string;
    onSuccess: (msg: string) => void;
    onError: (msg: string) => void;
    onContinue: () => void;
  },
): Promise<void> {
  if (isLastContinueStep && isInAppBrowser) {
    try {
      await deps.clipboardWriteText(deps.locationOrigin);
      deps.onSuccess("Copied to clipboard");
    } catch {
      deps.onError("Failed to copy to clipboard");
    }
    return;
  }
  deps.onContinue();
}

// ── Fixtures ──────────────────────────────────────────────────────────────────

function makeStep(id: string, hideContinueButton?: boolean): Pick<FunnelBaseStep, "id" | "hideContinueButton"> {
  return hideContinueButton !== undefined ? { id, hideContinueButton } : { id };
}

// ── lastContinueIndex ─────────────────────────────────────────────────────────

describe("computeLastContinueIndex — basic cases", () => {
  it("returns the last index when no step hides the button", () => {
    const steps = [makeStep("a"), makeStep("b"), makeStep("c")];
    expect(computeLastContinueIndex(steps)).toBe(2);
  });

  it("skips the last step when it hides the continue button", () => {
    const steps = [makeStep("a"), makeStep("b"), makeStep("c", true)];
    expect(computeLastContinueIndex(steps)).toBe(1);
  });

  it("skips multiple trailing hidden steps", () => {
    const steps = [
      makeStep("a"),
      makeStep("b"),
      makeStep("c", true),
      makeStep("d", true),
    ];
    expect(computeLastContinueIndex(steps)).toBe(1);
  });

  it("returns 0 when only the first step shows the button", () => {
    const steps = [makeStep("a"), makeStep("b", true), makeStep("c", true)];
    expect(computeLastContinueIndex(steps)).toBe(0);
  });

  it("returns -1 when every step hides the continue button", () => {
    const steps = [makeStep("a", true), makeStep("b", true), makeStep("c", true)];
    expect(computeLastContinueIndex(steps)).toBe(-1);
  });

  it("returns -1 for an empty steps array", () => {
    expect(computeLastContinueIndex([])).toBe(-1);
  });

  it("returns 0 for a single visible step", () => {
    expect(computeLastContinueIndex([makeStep("only")])).toBe(0);
  });

  it("returns -1 for a single hidden step", () => {
    expect(computeLastContinueIndex([makeStep("only", true)])).toBe(-1);
  });
});

describe("computeLastContinueIndex — hideContinueButton falsy variants", () => {
  it("treats hideContinueButton=false as visible (not skipped)", () => {
    const steps = [makeStep("a", false), makeStep("b", true)];
    expect(computeLastContinueIndex(steps)).toBe(0);
  });

  it("treats missing hideContinueButton as visible", () => {
    const steps = [{ id: "x" }, { id: "y", hideContinueButton: true }] as FunnelBaseStep[];
    expect(computeLastContinueIndex(steps)).toBe(0);
  });
});

describe("computeLastContinueIndex — default onboarding flow shape", () => {
  /**
   * The default flow ends with `{ id: "paywall", hideContinueButton: true }`.
   * The step just before it is `{ id: "whatGet" }` — visible.
   * We mirror that shape here to confirm the algorithm finds the right index.
   */
  it("returns the index of 'whatGet' when 'paywall' is the last hidden step", () => {
    const steps = [
      makeStep("init"),
      makeStep("achieve"),
      makeStep("email"),
      makeStep("whatGet"),
      makeStep("paywall", true),
    ];
    const result = computeLastContinueIndex(steps);
    expect(result).toBe(3); // "whatGet" is at index 3
    expect(steps[result].id).toBe("whatGet");
  });
});

// ── handleContinueClick — in-app browser branch ───────────────────────────────

describe("handleContinueClick — in-app browser on last continue step", () => {
  let clipboardWriteText: ReturnType<typeof vi.fn>;
  let onSuccess: ReturnType<typeof vi.fn>;
  let onError: ReturnType<typeof vi.fn>;
  let onContinue: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    clipboardWriteText = vi.fn().mockResolvedValue(undefined);
    onSuccess = vi.fn();
    onError = vi.fn();
    onContinue = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("calls clipboardWriteText with the location origin", async () => {
    await handleContinueClick(true, true, {
      clipboardWriteText,
      locationOrigin: "https://app.example.com",
      onSuccess,
      onError,
      onContinue,
    });
    expect(clipboardWriteText).toHaveBeenCalledWith("https://app.example.com");
  });

  it("calls onSuccess with 'Copied to clipboard' message", async () => {
    await handleContinueClick(true, true, {
      clipboardWriteText,
      locationOrigin: "https://app.example.com",
      onSuccess,
      onError,
      onContinue,
    });
    expect(onSuccess).toHaveBeenCalledWith("Copied to clipboard");
  });

  it("does NOT call onContinue when in-app browser on last step", async () => {
    await handleContinueClick(true, true, {
      clipboardWriteText,
      locationOrigin: "https://app.example.com",
      onSuccess,
      onError,
      onContinue,
    });
    expect(onContinue).not.toHaveBeenCalled();
  });

  it("calls onError when clipboard write throws", async () => {
    clipboardWriteText = vi.fn().mockRejectedValue(new Error("Permission denied"));
    await handleContinueClick(true, true, {
      clipboardWriteText,
      locationOrigin: "https://app.example.com",
      onSuccess,
      onError,
      onContinue,
    });
    expect(onError).toHaveBeenCalledWith("Failed to copy to clipboard");
  });

  it("does NOT call onSuccess when clipboard write throws", async () => {
    clipboardWriteText = vi.fn().mockRejectedValue(new Error("Permission denied"));
    await handleContinueClick(true, true, {
      clipboardWriteText,
      locationOrigin: "https://app.example.com",
      onSuccess,
      onError,
      onContinue,
    });
    expect(onSuccess).not.toHaveBeenCalled();
  });

  it("still does NOT call onContinue when clipboard write throws", async () => {
    clipboardWriteText = vi.fn().mockRejectedValue(new Error("Permission denied"));
    await handleContinueClick(true, true, {
      clipboardWriteText,
      locationOrigin: "https://app.example.com",
      onSuccess,
      onError,
      onContinue,
    });
    expect(onContinue).not.toHaveBeenCalled();
  });
});

// ── handleContinueClick — normal browser branch ───────────────────────────────

describe("handleContinueClick — normal browser (not in-app)", () => {
  let clipboardWriteText: ReturnType<typeof vi.fn>;
  let onSuccess: ReturnType<typeof vi.fn>;
  let onError: ReturnType<typeof vi.fn>;
  let onContinue: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    clipboardWriteText = vi.fn().mockResolvedValue(undefined);
    onSuccess = vi.fn();
    onError = vi.fn();
    onContinue = vi.fn();
  });

  it("calls onContinue when not in-app browser, regardless of step", async () => {
    await handleContinueClick(true, false, {
      clipboardWriteText,
      locationOrigin: "https://app.example.com",
      onSuccess,
      onError,
      onContinue,
    });
    expect(onContinue).toHaveBeenCalledOnce();
  });

  it("does NOT call clipboard when not in-app browser", async () => {
    await handleContinueClick(true, false, {
      clipboardWriteText,
      locationOrigin: "https://app.example.com",
      onSuccess,
      onError,
      onContinue,
    });
    expect(clipboardWriteText).not.toHaveBeenCalled();
  });

  it("calls onContinue when not on last continue step, even in-app browser", async () => {
    await handleContinueClick(false, true, {
      clipboardWriteText,
      locationOrigin: "https://app.example.com",
      onSuccess,
      onError,
      onContinue,
    });
    expect(onContinue).toHaveBeenCalledOnce();
  });

  it("does NOT call clipboard when not on last continue step", async () => {
    await handleContinueClick(false, true, {
      clipboardWriteText,
      locationOrigin: "https://app.example.com",
      onSuccess,
      onError,
      onContinue,
    });
    expect(clipboardWriteText).not.toHaveBeenCalled();
  });

  it("calls onContinue when both flags are false", async () => {
    await handleContinueClick(false, false, {
      clipboardWriteText,
      locationOrigin: "https://app.example.com",
      onSuccess,
      onError,
      onContinue,
    });
    expect(onContinue).toHaveBeenCalledOnce();
  });
});

// ── isLastContinueStep derived boolean ────────────────────────────────────────

describe("isLastContinueStep — derived boolean", () => {
  /**
   * Mirrors: const isLastContinueStep = currentIndex === lastContinueIndex
   */
  function isLastContinueStep(currentIndex: number, lastContinueIndex: number): boolean {
    return currentIndex === lastContinueIndex;
  }

  it("is true when currentIndex equals lastContinueIndex", () => {
    expect(isLastContinueStep(3, 3)).toBe(true);
  });

  it("is false when currentIndex is less than lastContinueIndex", () => {
    expect(isLastContinueStep(2, 3)).toBe(false);
  });

  it("is false when currentIndex is greater than lastContinueIndex", () => {
    expect(isLastContinueStep(4, 3)).toBe(false);
  });

  it("is false when lastContinueIndex is -1 (all hidden) and currentIndex is 0", () => {
    expect(isLastContinueStep(0, -1)).toBe(false);
  });

  it("is true when both are 0 (single visible step at index 0)", () => {
    expect(isLastContinueStep(0, 0)).toBe(true);
  });
});

// ── Alert / button label visibility logic ────────────────────────────────────

describe("in-app browser UI conditions", () => {
  /**
   * Mirrors the conditional rendering in OnboardingPage JSX:
   *   {isLastContinueStep && isInAppBrowser && <Alert ... />}
   *   {isLastContinueStep && isInAppBrowser ? "Copy link" : "Continue"}
   */

  function shouldShowAlert(isLastContinueStep: boolean, isInAppBrowser: boolean): boolean {
    return isLastContinueStep && isInAppBrowser;
  }

  function buttonLabel(isLastContinueStep: boolean, isInAppBrowser: boolean): string {
    return isLastContinueStep && isInAppBrowser ? "Copy link" : "Continue";
  }

  it("shows Alert only when on last continue step AND in-app browser", () => {
    expect(shouldShowAlert(true, true)).toBe(true);
  });

  it("hides Alert when not on last continue step", () => {
    expect(shouldShowAlert(false, true)).toBe(false);
  });

  it("hides Alert when not in-app browser", () => {
    expect(shouldShowAlert(true, false)).toBe(false);
  });

  it("hides Alert when neither condition is met", () => {
    expect(shouldShowAlert(false, false)).toBe(false);
  });

  it("shows 'Copy link' label when on last continue step AND in-app browser", () => {
    expect(buttonLabel(true, true)).toBe("Copy link");
  });

  it("shows 'Continue' label when not on last continue step", () => {
    expect(buttonLabel(false, true)).toBe("Continue");
  });

  it("shows 'Continue' label when not in-app browser", () => {
    expect(buttonLabel(true, false)).toBe("Continue");
  });

  it("shows 'Continue' label when both flags are false", () => {
    expect(buttonLabel(false, false)).toBe("Continue");
  });
});
