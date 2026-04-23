/**
 * @vitest-environment node
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  BAR_VALUES,
  GOAL_BAR_INDEX,
  PLAN_STEP_BAR_ANIMATION_MS,
  PLAN_STEP_BAR_CHART_MAX_HEIGHT_PX,
  PLAN_STEP_BAR_GAP,
} from "../model/onboarding-plan-step.const";
import {
  getGoalMonthLabel,
  getMonthLabels,
} from "../model/get-onboarding-plan-month-labels";

describe("onboarding-plan-step.const", () => {
  it("BAR_VALUES matches six-bar illustrative chart", () => {
    expect(BAR_VALUES).toHaveLength(6);
    expect(BAR_VALUES.every((n) => typeof n === "number")).toBe(true);
  });

  it("GOAL_BAR_INDEX points inside BAR_VALUES", () => {
    expect(GOAL_BAR_INDEX).toBeGreaterThanOrEqual(0);
    expect(GOAL_BAR_INDEX).toBeLessThan(BAR_VALUES.length);
  });

  it("chart layout constants are positive / non-empty", () => {
    expect(PLAN_STEP_BAR_CHART_MAX_HEIGHT_PX).toBeGreaterThan(0);
    expect(PLAN_STEP_BAR_GAP.length).toBeGreaterThan(0);
    expect(PLAN_STEP_BAR_ANIMATION_MS).toBeGreaterThan(0);
  });
});

describe("get-onboarding-plan-month-labels", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-05-01T12:00:00.000Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("getMonthLabels returns two distinct uppercase month tokens", () => {
    const [start, end] = getMonthLabels();
    expect(start).toBeTruthy();
    expect(end).toBeTruthy();
    expect(start).toBe(start.toUpperCase());
    expect(end).toBe(end.toUpperCase());
    expect(start).not.toEqual(end);
  });

  it("getMonthLabels is stable for the same clock", () => {
    expect(getMonthLabels()).toEqual(getMonthLabels());
  });

  it("getGoalMonthLabel includes a calendar year", () => {
    expect(getGoalMonthLabel()).toMatch(/\d{4}/);
  });
});
