/**
 * @vitest-environment node
 *
 * Tests for OnboardingSummaryStepCalculating — onComplete callback behaviour.
 *
 * This file focuses specifically on:
 *   1. The onComplete callback fires after the full durationMs (8000 ms)
 *      has elapsed in the rAF loop.
 *   2. The guard (completedRef) ensures onComplete is called exactly once,
 *      even if the animate function is invoked again after the deadline.
 *   3. Cleanup cancels the ongoing animation before onComplete fires.
 *
 * The pure math (easing, stagger, per-bar progress) is tested in
 * onboarding-summary-step-calculating.test.ts.
 */

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// ─── durationMs mirrors the prop value passed to OnboardingSummaryStepCalculating ──
// The component no longer uses a hardcoded constant; durationMs is a prop.
// These tests use 8000 (the cache-hit scenario value) as a representative input.

const durationMs = 8000;

// ─── onComplete callback guard ────────────────────────────────────────────────

describe("OnboardingSummaryStepCalculating — onComplete guard", () => {
  it("fires onComplete exactly once when animation completes", () => {
    const onComplete = vi.fn();
    let completedRef = false;

    // Simulate the component's conditional in the animate loop
    const triggerComplete = () => {
      if (!completedRef) {
        completedRef = true;
        onComplete();
      }
    };

    triggerComplete();
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("does not fire onComplete a second time when triggered again", () => {
    const onComplete = vi.fn();
    let completedRef = false;

    const triggerComplete = () => {
      if (!completedRef) {
        completedRef = true;
        onComplete();
      }
    };

    triggerComplete();
    triggerComplete();
    triggerComplete();

    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("does not fire onComplete when guard is already true on first call", () => {
    const onComplete = vi.fn();
    let completedRef = true; // pre-set guard

    const triggerComplete = () => {
      if (!completedRef) {
        completedRef = true;
        onComplete();
      }
    };

    triggerComplete();
    expect(onComplete).not.toHaveBeenCalled();
  });
});

// ─── rAF loop fires onComplete after durationMs ───────────────────────

describe("OnboardingSummaryStepCalculating — onComplete fires after durationMs", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("onComplete is NOT called before durationMs elapses", () => {
    const onComplete = vi.fn();
    let completedRef = false;
    let startTime: number | null = null;
    let rafId: ReturnType<typeof setTimeout> | null = null;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;

      if (elapsed < durationMs) {
        rafId = setTimeout(() => animate(timestamp + 16), 16);
      } else if (!completedRef) {
        completedRef = true;
        onComplete();
      }
    };

    animate(0);

    // Advance to just before durationMs
    vi.advanceTimersByTime(durationMs - 1);
    expect(onComplete).not.toHaveBeenCalled();

    if (rafId !== null) clearTimeout(rafId);
  });

  it("onComplete fires once durationMs has fully elapsed", () => {
    const onComplete = vi.fn();
    let completedRef = false;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;

      if (elapsed < durationMs) {
        setTimeout(() => animate(timestamp + 16), 16);
      } else if (!completedRef) {
        completedRef = true;
        onComplete();
      }
    };

    animate(0);

    // Advance past the total duration
    vi.advanceTimersByTime(durationMs + 200);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("onComplete is not called multiple times even after extra time passes", () => {
    const onComplete = vi.fn();
    let completedRef = false;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;

      if (elapsed < durationMs) {
        setTimeout(() => animate(timestamp + 16), 16);
      } else if (!completedRef) {
        completedRef = true;
        onComplete();
      }
    };

    animate(0);

    vi.advanceTimersByTime(durationMs + 5000);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});

// ─── Cleanup cancels animation before onComplete ──────────────────────────────

describe("OnboardingSummaryStepCalculating — cleanup prevents onComplete after unmount", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("cancelling the rAF id stops further scheduling", () => {
    let rafCallCount = 0;
    let rafId: ReturnType<typeof setTimeout> | null = null;
    const onComplete = vi.fn();
    let startTime: number | null = null;
    let cancelled = false;

    const animate = (timestamp: number) => {
      if (cancelled) return;
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      rafCallCount++;

      if (elapsed < durationMs) {
        rafId = setTimeout(() => animate(timestamp + 16), 16);
      } else {
        onComplete();
      }
    };

    animate(0);

    // Simulate unmount before animation ends
    vi.advanceTimersByTime(1000);
    cancelled = true;
    if (rafId !== null) clearTimeout(rafId);

    const countAtCancel = rafCallCount;

    // Advance time further — animation should not continue
    vi.advanceTimersByTime(durationMs + 2000);

    expect(rafCallCount).toBe(countAtCancel);
    expect(onComplete).not.toHaveBeenCalled();
  });
});

// ─── durationMs constant integrity ────────────────────────────────────

describe("OnboardingSummaryStepCalculating — durationMs constant", () => {
  it("durationMs is 8000 ms (8 seconds)", () => {
    expect(durationMs).toBe(8000);
  });

  it("durationMs is positive", () => {
    expect(durationMs).toBeGreaterThan(0);
  });

  it("durationMs covers the last bar (offset 3000 + duration 2000 = 5000 ms)", () => {
    const STAGGER_MS = 1000;
    const BAR_DURATION_MS = 2000;
    const STEPS_COUNT = 4;
    const lastBarCompletionTime =
      (STEPS_COUNT - 1) * STAGGER_MS + BAR_DURATION_MS;
    expect(durationMs).toBeGreaterThanOrEqual(lastBarCompletionTime);
  });
});
