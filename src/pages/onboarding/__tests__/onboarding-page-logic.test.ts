/**
 * @vitest-environment node
 *
 * Tests for OnboardingPage — extracted pure logic.
 *
 * Strategy: the key behaviours tested here are:
 *
 *   1. `handleContinueClick` in-app browser branch — when
 *      `isLastContinueStep && isInAppBrowser` the handler copies the link
 *      and returns early without calling `onContinue`.
 *
 *   2. `handleContinueClick` async interceptor — when `onBeforeContinue` is
 *      set, it is awaited before calling `onContinue`. If it rejects,
 *      `onContinue` is NOT called.
 *
 *   3. `isLastContinueStep` derived boolean.
 *
 *   4. In-app browser UI conditions (Alert visibility, button label).
 *
 * All pieces are extracted as pure functions mirroring the component's
 * implementation exactly, so tests stay independent of React rendering and
 * require no DOM.
 */

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// ── Pure-logic mirrors of OnboardingPage internals ────────────────────────────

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
 *   if (onBeforeContinue) {
 *     setContinuePending(true);
 *     try { await onBeforeContinue(); }
 *     catch { setContinuePending(false); return; }
 *     setContinuePending(false);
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
    onBeforeContinue: (() => Promise<void>) | null;
    setContinuePending: (v: boolean) => void;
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

  if (deps.onBeforeContinue) {
    deps.setContinuePending(true);
    try {
      await deps.onBeforeContinue();
    } catch (err) {
      console.error("[Funnel] onBeforeContinue rejected:", err);
      deps.setContinuePending(false);
      return;
    }
    deps.setContinuePending(false);
  }

  deps.onContinue();
}

// ── Fixtures ──────────────────────────────────────────────────────────────────

function makeDefaultDeps(
  overrides: Partial<Parameters<typeof handleContinueClick>[2]> = {},
): Parameters<typeof handleContinueClick>[2] {
  return {
    clipboardWriteText: vi.fn().mockResolvedValue(undefined),
    locationOrigin: "https://app.example.com",
    onSuccess: vi.fn(),
    onError: vi.fn(),
    onBeforeContinue: null,
    setContinuePending: vi.fn(),
    onContinue: vi.fn(),
    ...overrides,
  };
}

// ── handleContinueClick — async interceptor ───────────────────────────────────

describe("handleContinueClick — onBeforeContinue interceptor", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("calls onBeforeContinue before onContinue", async () => {
    const callOrder: string[] = [];
    const onBeforeContinue = vi.fn().mockImplementation(async () => {
      callOrder.push("before");
    });
    const onContinue = vi.fn().mockImplementation(() => {
      callOrder.push("continue");
    });
    const deps = makeDefaultDeps({ onBeforeContinue, onContinue });

    await handleContinueClick(false, false, deps);

    expect(callOrder).toEqual(["before", "continue"]);
  });

  it("does NOT call onContinue when onBeforeContinue rejects", async () => {
    const onBeforeContinue = vi
      .fn()
      .mockRejectedValue(new Error("Checkout closed"));
    const onContinue = vi.fn();
    const deps = makeDefaultDeps({ onBeforeContinue, onContinue });

    await handleContinueClick(false, false, deps);

    expect(onContinue).not.toHaveBeenCalled();
  });

  it("sets continuePending to true then false when onBeforeContinue resolves", async () => {
    const setContinuePending = vi.fn();
    const onBeforeContinue = vi.fn().mockResolvedValue(undefined);
    const deps = makeDefaultDeps({ onBeforeContinue, setContinuePending });

    await handleContinueClick(false, false, deps);

    expect(setContinuePending).toHaveBeenCalledWith(true);
    expect(setContinuePending).toHaveBeenCalledWith(false);
    expect(setContinuePending).toHaveBeenCalledTimes(2);
  });

  it("sets continuePending to false and returns early when onBeforeContinue rejects", async () => {
    const setContinuePending = vi.fn();
    const onBeforeContinue = vi
      .fn()
      .mockRejectedValue(new Error("Checkout closed"));
    const onContinue = vi.fn();
    const deps = makeDefaultDeps({
      onBeforeContinue,
      setContinuePending,
      onContinue,
    });

    await handleContinueClick(false, false, deps);

    expect(setContinuePending).toHaveBeenCalledWith(true);
    expect(setContinuePending).toHaveBeenCalledWith(false);
    expect(onContinue).not.toHaveBeenCalled();
  });

  it("calls onContinue directly when onBeforeContinue is null", async () => {
    const onContinue = vi.fn();
    const deps = makeDefaultDeps({ onBeforeContinue: null, onContinue });

    await handleContinueClick(false, false, deps);

    expect(onContinue).toHaveBeenCalledOnce();
  });

  it("does NOT call onContinue in in-app browser branch even with onBeforeContinue set", async () => {
    const onBeforeContinue = vi.fn().mockResolvedValue(undefined);
    const onContinue = vi.fn();
    const deps = makeDefaultDeps({ onBeforeContinue, onContinue });

    await handleContinueClick(true, true, deps);

    expect(onBeforeContinue).not.toHaveBeenCalled();
    expect(onContinue).not.toHaveBeenCalled();
  });
});

// ── handleContinueClick — in-app browser branch ───────────────────────────────

describe("handleContinueClick — in-app browser on last continue step", () => {
  let deps: ReturnType<typeof makeDefaultDeps>;

  beforeEach(() => {
    deps = makeDefaultDeps();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("calls clipboardWriteText with the location origin", async () => {
    await handleContinueClick(true, true, deps);
    expect(deps.clipboardWriteText).toHaveBeenCalledWith(
      "https://app.example.com",
    );
  });

  it("calls onSuccess with 'Copied to clipboard' message", async () => {
    await handleContinueClick(true, true, deps);
    expect(deps.onSuccess).toHaveBeenCalledWith("Copied to clipboard");
  });

  it("does NOT call onContinue when in-app browser on last step", async () => {
    await handleContinueClick(true, true, deps);
    expect(deps.onContinue).not.toHaveBeenCalled();
  });

  it("calls onError when clipboard write throws", async () => {
    const failDeps = makeDefaultDeps({
      clipboardWriteText: vi
        .fn()
        .mockRejectedValue(new Error("Permission denied")),
    });
    await handleContinueClick(true, true, failDeps);
    expect(failDeps.onError).toHaveBeenCalledWith("Failed to copy to clipboard");
  });

  it("does NOT call onSuccess when clipboard write throws", async () => {
    const failDeps = makeDefaultDeps({
      clipboardWriteText: vi
        .fn()
        .mockRejectedValue(new Error("Permission denied")),
    });
    await handleContinueClick(true, true, failDeps);
    expect(failDeps.onSuccess).not.toHaveBeenCalled();
  });

  it("still does NOT call onContinue when clipboard write throws", async () => {
    const failDeps = makeDefaultDeps({
      clipboardWriteText: vi
        .fn()
        .mockRejectedValue(new Error("Permission denied")),
    });
    await handleContinueClick(true, true, failDeps);
    expect(failDeps.onContinue).not.toHaveBeenCalled();
  });
});

// ── handleContinueClick — normal browser branch ───────────────────────────────

describe("handleContinueClick — normal browser (not in-app)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("calls onContinue when not in-app browser, regardless of step", async () => {
    const deps = makeDefaultDeps();
    await handleContinueClick(true, false, deps);
    expect(deps.onContinue).toHaveBeenCalledOnce();
  });

  it("does NOT call clipboard when not in-app browser", async () => {
    const deps = makeDefaultDeps();
    await handleContinueClick(true, false, deps);
    expect(deps.clipboardWriteText).not.toHaveBeenCalled();
  });

  it("calls onContinue when not on last continue step, even in-app browser", async () => {
    const deps = makeDefaultDeps();
    await handleContinueClick(false, true, deps);
    expect(deps.onContinue).toHaveBeenCalledOnce();
  });

  it("does NOT call clipboard when not on last continue step", async () => {
    const deps = makeDefaultDeps();
    await handleContinueClick(false, true, deps);
    expect(deps.clipboardWriteText).not.toHaveBeenCalled();
  });

  it("calls onContinue when both flags are false", async () => {
    const deps = makeDefaultDeps();
    await handleContinueClick(false, false, deps);
    expect(deps.onContinue).toHaveBeenCalledOnce();
  });
});

// ── onBeforeContinueRef auto-reset on step change ─────────────────────────────

describe("onBeforeContinueRef — auto-reset when step changes", () => {
  /**
   * Mirrors the useEffect in OnboardingPage:
   *
   *   useEffect(() => {
   *     onBeforeContinueRef.current = null;
   *   }, [currentStep.id]);
   */
  function simulateStepChangeEffect(
    ref: { current: (() => Promise<void>) | null },
  ): void {
    ref.current = null;
  }

  it("nulls the ref when the step changes", () => {
    const ref: { current: (() => Promise<void>) | null } = {
      current: vi.fn().mockResolvedValue(undefined),
    };

    expect(ref.current).not.toBeNull();
    simulateStepChangeEffect(ref);
    expect(ref.current).toBeNull();
  });

  it("handleContinueClick bypasses interceptor and calls onContinue directly after ref is reset", async () => {
    const ref: { current: (() => Promise<void>) | null } = {
      current: vi.fn().mockResolvedValue(undefined),
    };
    const setContinuePending = vi.fn();
    const onContinue = vi.fn();

    // Simulate step change — ref is reset
    simulateStepChangeEffect(ref);

    // Build deps reflecting the post-reset state
    const deps = makeDefaultDeps({
      onBeforeContinue: ref.current, // null after reset
      setContinuePending,
      onContinue,
    });

    await handleContinueClick(false, false, deps);

    expect(setContinuePending).not.toHaveBeenCalled();
    expect(onContinue).toHaveBeenCalledOnce();
  });
});

// ── isLastContinueStep derived boolean ────────────────────────────────────────

describe("isLastContinueStep — derived boolean", () => {
  /**
   * Mirrors: const isLastContinueStep = currentIndex === lastContinueIndex
   */
  function isLastContinueStep(
    currentIndex: number,
    lastContinueIndex: number,
  ): boolean {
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

  function shouldShowAlert(
    isLastContinueStep: boolean,
    isInAppBrowser: boolean,
  ): boolean {
    return isLastContinueStep && isInAppBrowser;
  }

  function buttonLabel(
    isLastContinueStep: boolean,
    isInAppBrowser: boolean,
  ): string {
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
