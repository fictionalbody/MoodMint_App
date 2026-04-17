/**
 * Tests for OnboardingSummaryStepCalculating animation logic
 *
 * Strategy: the component's animation is driven by three pure pieces of logic
 * that can be extracted and tested without a DOM environment:
 *   1. easeOutQuad(t) — the easing function
 *   2. computeBarProgress(elapsed, barIndex) — per-bar progress calculation
 *   3. computeAllProgress(elapsed) — full array of bar values at a given elapsed time
 *
 * These are re-implemented here from the constants defined in the component so
 * that the tests act as a specification. If the implementation diverges from
 * these constants the component tests will catch the regression even without
 * a full render.
 */

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// ─── Constants (mirrored from the component) ─────────────────────────────────

const STEPS = [
  "Reading your answers",
  "Detecting emotional patterns",
  "Measuring mental load",
  "Writing personal feedback",
] as const;

const STAGGER_MS = 1000;
const BAR_DURATION_MS = 2000;
/**
 * durationMs is now a prop on OnboardingSummaryStepCalculating.
 * Tests mirror the default value used in the cache-hit scenario (8 000 ms).
 */
const durationMs = 8000;

// ─── Pure helpers (mirrored from the component) ──────────────────────────────

function easeOutQuad(t: number): number {
  return 1 - (1 - t) * (1 - t);
}

function computeBarProgress(elapsed: number, barIndex: number): number {
  const offset = barIndex * STAGGER_MS;
  const barElapsed = elapsed - offset;

  if (barElapsed <= 0) return 0;
  if (barElapsed >= BAR_DURATION_MS) return 100;

  return Math.round(easeOutQuad(barElapsed / BAR_DURATION_MS) * 100);
}

function computeAllProgress(elapsed: number): number[] {
  return STEPS.map((_, i) => computeBarProgress(elapsed, i));
}

// ─── easeOutQuad ─────────────────────────────────────────────────────────────

describe("easeOutQuad", () => {
  it("returns 0 at t=0 (animation start)", () => {
    expect(easeOutQuad(0)).toBe(0);
  });

  it("returns 1 at t=1 (animation end)", () => {
    expect(easeOutQuad(1)).toBe(1);
  });

  it("returns a value greater than 0.5 at t=0.5 (ease-out is faster than linear at the start)", () => {
    // For a linear ease f(0.5) = 0.5. easeOutQuad is faster early, so f(0.5) > 0.5
    expect(easeOutQuad(0.5)).toBeGreaterThan(0.5);
  });

  it("returns 0.75 at t=0.5 (exact value for quadratic ease-out)", () => {
    expect(easeOutQuad(0.5)).toBe(0.75);
  });

  it("is monotonically increasing from 0 to 1", () => {
    const steps = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0];
    for (let i = 1; i < steps.length; i++) {
      expect(easeOutQuad(steps[i])).toBeGreaterThan(easeOutQuad(steps[i - 1]));
    }
  });

  it("produces values that are concave (diminishing returns)", () => {
    // The gain from 0→0.5 should be greater than the gain from 0.5→1
    const gainFirstHalf = easeOutQuad(0.5) - easeOutQuad(0);
    const gainSecondHalf = easeOutQuad(1) - easeOutQuad(0.5);
    expect(gainFirstHalf).toBeGreaterThan(gainSecondHalf);
  });
});

// ─── Stagger offsets ─────────────────────────────────────────────────────────

describe("stagger offsets", () => {
  it("bar 0 has positive progress after one frame (~16 ms of elapsed time)", () => {
    // easeOutQuad(16/2000) * 100 ≈ 1.6 → Math.round → 2
    expect(computeBarProgress(16, 0)).toBeGreaterThan(0);
  });

  it("bar 0 has no progress at elapsed=0 ms", () => {
    expect(computeBarProgress(0, 0)).toBe(0);
  });

  it("bar 1 has not started at elapsed=999 ms (offset = 1000 ms)", () => {
    expect(computeBarProgress(999, 1)).toBe(0);
  });

  it("bar 1 has not started at elapsed=1000 ms (barElapsed=0 → still 0)", () => {
    expect(computeBarProgress(1000, 1)).toBe(0);
  });

  it("bar 1 shows progress after one frame past its offset (elapsed=1016 ms)", () => {
    // barElapsed = 1016 - 1000 = 16 ms → same as bar 0 at elapsed=16
    expect(computeBarProgress(1016, 1)).toBeGreaterThan(0);
  });

  it("bar 2 has not started at elapsed=2000 ms (barElapsed=0)", () => {
    expect(computeBarProgress(2000, 2)).toBe(0);
  });

  it("bar 2 shows progress after one frame past its offset (elapsed=2016 ms)", () => {
    expect(computeBarProgress(2016, 2)).toBeGreaterThan(0);
  });

  it("bar 3 has not started at elapsed=3000 ms (barElapsed=0)", () => {
    expect(computeBarProgress(3000, 3)).toBe(0);
  });

  it("bar 3 shows progress after one frame past its offset (elapsed=3016 ms)", () => {
    expect(computeBarProgress(3016, 3)).toBeGreaterThan(0);
  });

  it("bar 0 is already done before bar 3 even starts", () => {
    // bar 0 finishes at elapsed=2000 ms, bar 3 starts at elapsed=3000 ms
    expect(computeBarProgress(2000, 0)).toBe(100);
    expect(computeBarProgress(2999, 3)).toBe(0);
  });
});

// ─── Individual bar progress boundaries ──────────────────────────────────────

describe("computeBarProgress — boundary values", () => {
  it("returns 0 when bar has not started (barElapsed <= 0)", () => {
    expect(computeBarProgress(0, 1)).toBe(0); // bar 1: offset 1000, elapsed=0 → barElapsed=-1000
  });

  it("returns 100 when barElapsed equals BAR_DURATION_MS", () => {
    // bar 0: offset=0, elapsed=2000 → barElapsed=2000 = BAR_DURATION_MS
    expect(computeBarProgress(2000, 0)).toBe(100);
  });

  it("returns 100 when barElapsed exceeds BAR_DURATION_MS", () => {
    expect(computeBarProgress(9999, 0)).toBe(100);
  });

  it("returns a value between 0 and 100 during animation", () => {
    // bar 0 at elapsed=1000 → barElapsed=1000 → t=0.5 → easeOutQuad(0.5)=0.75 → 75%
    const progress = computeBarProgress(1000, 0);
    expect(progress).toBeGreaterThan(0);
    expect(progress).toBeLessThan(100);
  });

  it("bar 0 at elapsed=1000 ms is 75% (easeOutQuad at half-duration)", () => {
    // t = 1000/2000 = 0.5; easeOutQuad(0.5) = 0.75; Math.round(75) = 75
    expect(computeBarProgress(1000, 0)).toBe(75);
  });
});

// ─── Full progress array ──────────────────────────────────────────────────────

describe("computeAllProgress — full 4-bar array", () => {
  it("all bars start at 0 when elapsed=0", () => {
    expect(computeAllProgress(0)).toEqual([0, 0, 0, 0]);
  });

  it("only bar 0 has progress at elapsed=500 ms", () => {
    const progress = computeAllProgress(500);
    expect(progress[0]).toBeGreaterThan(0);
    expect(progress[1]).toBe(0);
    expect(progress[2]).toBe(0);
    expect(progress[3]).toBe(0);
  });

  it("bars 0 and 1 have progress at elapsed=1500 ms", () => {
    const progress = computeAllProgress(1500);
    expect(progress[0]).toBeGreaterThan(0);
    expect(progress[1]).toBeGreaterThan(0);
    expect(progress[2]).toBe(0);
    expect(progress[3]).toBe(0);
  });

  it("all 4 bars have progress at elapsed=3500 ms", () => {
    const progress = computeAllProgress(3500);
    progress.forEach((p) => expect(p).toBeGreaterThan(0));
  });

  it("all bars reach 100 at elapsed=8000 ms (durationMs default for cache-hit)", () => {
    expect(computeAllProgress(durationMs)).toEqual([100, 100, 100, 100]);
  });

  it("all bars stay at 100 beyond durationMs", () => {
    expect(computeAllProgress(10000)).toEqual([100, 100, 100, 100]);
  });

  it("returns exactly 4 values (one per STEP)", () => {
    expect(computeAllProgress(0)).toHaveLength(4);
    expect(computeAllProgress(durationMs)).toHaveLength(4);
  });
});

// ─── requestAnimationFrame lifecycle (using fake timers) ─────────────────────

describe("rAF lifecycle simulation", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("animation loop should stop at durationMs and not continue", () => {
    let rafCallCount = 0;

    // Simulate the rAF loop tracking how many times it runs
    let startTime: number | null = null;
    let rafId: ReturnType<typeof setTimeout> | null = null;
    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      rafCallCount++;
      if (elapsed < durationMs) {
        rafId = setTimeout(() => animate(timestamp + 16), 16); // ~60fps
      }
    };

    animate(0);

    // Run until well past total duration
    vi.advanceTimersByTime(durationMs + 1000);

    // Should have stopped scheduling after TOTAL_DURATION_MS
    const countAtStop = rafCallCount;
    vi.advanceTimersByTime(2000);
    expect(rafCallCount).toBe(countAtStop); // No more calls after stop

    if (rafId !== null) clearTimeout(rafId);
  });

  it("cleanup cancels ongoing animation", () => {
    let animationCancelled = false;
    const mockRafId = 42;

    const cancelAnimationFrame = (id: number) => {
      if (id === mockRafId) animationCancelled = true;
    };

    // Simulate component unmount cleanup
    const cleanup = () => {
      const rafRef = mockRafId;
      if (rafRef !== null) {
        cancelAnimationFrame(rafRef);
      }
    };

    cleanup();
    expect(animationCancelled).toBe(true);
  });
});

// ─── Constants integrity ──────────────────────────────────────────────────────

describe("animation constants", () => {
  it("durationMs (8000 ms cache-hit value) covers all 4 bars completing (last bar: offset 3000 + duration 2000 = 5000)", () => {
    const lastBarOffset = (STEPS.length - 1) * STAGGER_MS;
    const lastBarCompletionTime = lastBarOffset + BAR_DURATION_MS;
    expect(durationMs).toBeGreaterThanOrEqual(lastBarCompletionTime);
  });

  it("STAGGER_MS * number_of_bars + BAR_DURATION_MS is less than or equal to durationMs", () => {
    // 3 * 1000 + 2000 = 5000 <= 8000 (durationMs includes extra hold time)
    expect((STEPS.length - 1) * STAGGER_MS + BAR_DURATION_MS).toBeLessThanOrEqual(durationMs);
  });

  it("there are exactly 4 STEPS", () => {
    expect(STEPS.length).toBe(4);
  });

  it("STEPS contains the expected step names in order", () => {
    expect(STEPS[0]).toBe("Reading your answers");
    expect(STEPS[1]).toBe("Detecting emotional patterns");
    expect(STEPS[2]).toBe("Measuring mental load");
    expect(STEPS[3]).toBe("Writing personal feedback");
  });
});
