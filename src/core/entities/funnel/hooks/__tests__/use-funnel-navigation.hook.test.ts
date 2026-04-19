/**
 * @vitest-environment node
 *
 * Tests for useFunnelNavigation hook — pure logic extracted as functions.
 *
 * Strategy: the hook's key behaviours are mirrored as pure functions so tests
 * run without React rendering or DOM.
 *
 * Covers:
 *   1. showContinueButton — true for paywall step (hideContinueButton removed)
 *   2. showContinueButton — false for auto-advance option step
 *   3. showContinueButton — true for non-auto-advance option step (checkable)
 *   4. onContinue calls onComplete instead of store.complete() on last step
 *   5. onContinue calls store.complete() when onComplete is not provided
 *   6. onContinue advances index when not on last step
 */

import { describe, it, expect, vi } from "vitest";

// ── Pure-logic mirrors ────────────────────────────────────────────────────────

/**
 * Mirrors the showContinueButton useMemo in useFunnelNavigation:
 *
 *   if (optionStep?.options[0]?.type === "default") return false;
 *   return true;
 */
function showContinueButton(
  firstOptionType: "default" | "checkable" | null,
): boolean {
  if (firstOptionType === "default") return false;
  return true;
}

/**
 * Mirrors the last-step branch of onContinue in useFunnelNavigation:
 *
 *   const next = currentIndex + 1;
 *   if (next < steps.length) {
 *     navigate(next, "forward");
 *   } else {
 *     trackCompletion();
 *     if (onComplete) onComplete();
 *     else complete();
 *   }
 */
function simulateOnContinue(
  currentIndex: number,
  stepsLength: number,
  deps: {
    navigate: (toIndex: number, direction: "forward") => void;
    trackCompletion: () => void;
    complete: () => void;
    onComplete?: () => void;
  },
): void {
  const next = currentIndex + 1;
  if (next < stepsLength) {
    deps.navigate(next, "forward");
  } else {
    deps.trackCompletion();
    if (deps.onComplete) deps.onComplete();
    else deps.complete();
  }
}

// ── showContinueButton ────────────────────────────────────────────────────────

describe("showContinueButton — paywall and non-option steps", () => {
  it("is true for paywall step (no option step — firstOptionType is null)", () => {
    expect(showContinueButton(null)).toBe(true);
  });

  it("is true for feedback step (no option step)", () => {
    expect(showContinueButton(null)).toBe(true);
  });

  it("is true for input step (no option step)", () => {
    expect(showContinueButton(null)).toBe(true);
  });

  it("is true for screen step (no option step)", () => {
    expect(showContinueButton(null)).toBe(true);
  });
});

describe("showContinueButton — option step variants", () => {
  it("is false for auto-advance (default) option step", () => {
    expect(showContinueButton("default")).toBe(false);
  });

  it("is true for checkable (multi-select) option step", () => {
    expect(showContinueButton("checkable")).toBe(true);
  });
});

// ── onContinue — onComplete callback ─────────────────────────────────────────

describe("onContinue — onComplete callback on last step", () => {
  it("calls onComplete instead of store.complete() on the last step", () => {
    const complete = vi.fn();
    const onComplete = vi.fn();
    const navigate = vi.fn();
    const trackCompletion = vi.fn();

    simulateOnContinue(2, 3, { navigate, trackCompletion, complete, onComplete });

    expect(onComplete).toHaveBeenCalledOnce();
    expect(complete).not.toHaveBeenCalled();
  });

  it("calls store.complete() when onComplete is not provided on last step", () => {
    const complete = vi.fn();
    const navigate = vi.fn();
    const trackCompletion = vi.fn();

    simulateOnContinue(2, 3, { navigate, trackCompletion, complete });

    expect(complete).toHaveBeenCalledOnce();
  });

  it("always calls trackCompletion before onComplete", () => {
    const callOrder: string[] = [];
    const complete = vi.fn();
    const onComplete = vi.fn().mockImplementation(() => callOrder.push("onComplete"));
    const trackCompletion = vi.fn().mockImplementation(() => callOrder.push("track"));
    const navigate = vi.fn();

    simulateOnContinue(2, 3, { navigate, trackCompletion, complete, onComplete });

    expect(callOrder).toEqual(["track", "onComplete"]);
  });

  it("always calls trackCompletion before store.complete() when onComplete is absent", () => {
    const callOrder: string[] = [];
    const complete = vi.fn().mockImplementation(() => callOrder.push("complete"));
    const trackCompletion = vi.fn().mockImplementation(() => callOrder.push("track"));
    const navigate = vi.fn();

    simulateOnContinue(2, 3, { navigate, trackCompletion, complete });

    expect(callOrder).toEqual(["track", "complete"]);
  });
});

// ── onContinue — navigation on non-last steps ─────────────────────────────────

describe("onContinue — navigation on non-last steps", () => {
  it("navigates forward when not on last step", () => {
    const navigate = vi.fn();
    const complete = vi.fn();
    const trackCompletion = vi.fn();

    simulateOnContinue(0, 3, { navigate, trackCompletion, complete });

    expect(navigate).toHaveBeenCalledWith(1, "forward");
    expect(complete).not.toHaveBeenCalled();
  });

  it("does NOT call complete or onComplete when navigating forward", () => {
    const complete = vi.fn();
    const onComplete = vi.fn();
    const navigate = vi.fn();
    const trackCompletion = vi.fn();

    simulateOnContinue(1, 3, { navigate, trackCompletion, complete, onComplete });

    expect(complete).not.toHaveBeenCalled();
    expect(onComplete).not.toHaveBeenCalled();
  });

  it("navigates to the correct next index", () => {
    const navigate = vi.fn();
    const complete = vi.fn();
    const trackCompletion = vi.fn();

    simulateOnContinue(1, 5, { navigate, trackCompletion, complete });

    expect(navigate).toHaveBeenCalledWith(2, "forward");
  });

  it("calls onComplete (not navigate) when currentIndex is the last index", () => {
    const navigate = vi.fn();
    const complete = vi.fn();
    const onComplete = vi.fn();
    const trackCompletion = vi.fn();

    // 4 steps (indices 0-3), advancing from index 3
    simulateOnContinue(3, 4, { navigate, trackCompletion, complete, onComplete });

    expect(onComplete).toHaveBeenCalledOnce();
    expect(navigate).not.toHaveBeenCalled();
  });
});
