/**
 * @vitest-environment node
 */
import { AxiosError } from "axios";
import { describe, expect, it } from "vitest";

import type { OnboardingActivationResponseDto } from "@/generated-base-api/data-contracts";

import { ACTIVATION_STATUS_STEP_COPY } from "../onboarding-activation-status-step.copy";
import {
  formatOnboardingActivationAuthSessionError,
  resolveActivationRefetchIntervalMs,
  resolveActivationStatusStepView,
  shouldShowActivationPollTimeoutUi,
} from "../onboarding-activation-status-step.model";
import { ACTIVATION_STATUS_POLL_MS } from "../onboarding-activation-status-step.constants";

describe("onboarding-activation-status-step.model", () => {
  describe("resolveActivationRefetchIntervalMs", () => {
    it("returns false when poll window expired", () => {
      expect(
        resolveActivationRefetchIntervalMs(
          true,
          false,
          { status: "created" } as OnboardingActivationResponseDto,
          ACTIVATION_STATUS_POLL_MS,
        ),
      ).toBe(false);
    });

    it("returns false when query errored", () => {
      expect(
        resolveActivationRefetchIntervalMs(
          false,
          true,
          { status: "created" } as OnboardingActivationResponseDto,
          ACTIVATION_STATUS_POLL_MS,
        ),
      ).toBe(false);
    });

    it("returns false for terminal statuses", () => {
      for (const status of ["paid", "claimed", "superseded"] as const) {
        expect(
          resolveActivationRefetchIntervalMs(
            false,
            false,
            { status } as OnboardingActivationResponseDto,
            ACTIVATION_STATUS_POLL_MS,
          ),
        ).toBe(false);
      }
    });

    it("returns poll interval while awaiting webhook", () => {
      expect(
        resolveActivationRefetchIntervalMs(
          false,
          false,
          { status: "created" } as OnboardingActivationResponseDto,
          ACTIVATION_STATUS_POLL_MS,
        ),
      ).toBe(ACTIVATION_STATUS_POLL_MS);
      expect(
        resolveActivationRefetchIntervalMs(
          false,
          false,
          undefined,
          ACTIVATION_STATUS_POLL_MS,
        ),
      ).toBe(ACTIVATION_STATUS_POLL_MS);
    });
  });

  describe("shouldShowActivationPollTimeoutUi", () => {
    it("is true when query errored", () => {
      expect(
        shouldShowActivationPollTimeoutUi({
          isError: true,
          pollExpired: false,
          isFetching: false,
          data: { status: "created" } as OnboardingActivationResponseDto,
        }),
      ).toBe(true);
    });

    it("is true when poll expired, status still created, not fetching", () => {
      expect(
        shouldShowActivationPollTimeoutUi({
          isError: false,
          pollExpired: true,
          isFetching: false,
          data: { status: "created" } as OnboardingActivationResponseDto,
        }),
      ).toBe(true);
    });

    it("is false while fetching after poll expiry", () => {
      expect(
        shouldShowActivationPollTimeoutUi({
          isError: false,
          pollExpired: true,
          isFetching: true,
          data: undefined,
        }),
      ).toBe(false);
    });

    it("is false when paid before auth-session runs", () => {
      expect(
        shouldShowActivationPollTimeoutUi({
          isError: false,
          pollExpired: true,
          isFetching: false,
          data: { status: "paid" } as OnboardingActivationResponseDto,
        }),
      ).toBe(false);
    });
  });

  describe("resolveActivationStatusStepView", () => {
    it("returns error when activationId absent — canChangeEmail true", () => {
      expect(
        resolveActivationStatusStepView({
          activationId: null,
          authError: null,
          data: undefined,
          showPollTimeout: false,
        }),
      ).toEqual({
        kind: "error",
        message: ACTIVATION_STATUS_STEP_COPY.error.defaultMessage,
        canChangeEmail: true,
      });
    });

    it("returns error with auth message when authError set — canChangeEmail false (user already paid)", () => {
      expect(
        resolveActivationStatusStepView({
          activationId: "a1",
          authError: "boom",
          data: { status: "paid" } as OnboardingActivationResponseDto,
          showPollTimeout: false,
        }),
      ).toEqual({ kind: "error", message: "boom", canChangeEmail: false });
    });

    it("returns error with claimed message for claimed status — canChangeEmail true", () => {
      expect(
        resolveActivationStatusStepView({
          activationId: "a1",
          authError: null,
          data: { status: "claimed" } as OnboardingActivationResponseDto,
          showPollTimeout: true,
        }),
      ).toEqual({
        kind: "error",
        message: ACTIVATION_STATUS_STEP_COPY.error.claimedMessage,
        canChangeEmail: true,
      });
    });

    it("returns error with superseded message for superseded status — canChangeEmail false", () => {
      expect(
        resolveActivationStatusStepView({
          activationId: "a1",
          authError: null,
          data: { status: "superseded" } as OnboardingActivationResponseDto,
          showPollTimeout: false,
        }),
      ).toEqual({
        kind: "error",
        message: ACTIVATION_STATUS_STEP_COPY.error.supersededMessage,
        canChangeEmail: false,
      });
    });

    it("returns timeout when showPollTimeout is true", () => {
      expect(
        resolveActivationStatusStepView({
          activationId: "a1",
          authError: null,
          data: { status: "created" } as OnboardingActivationResponseDto,
          showPollTimeout: true,
        }),
      ).toEqual({ kind: "timeout" });
    });

    it("includes email line for paid and awaiting_payment", () => {
      expect(
        resolveActivationStatusStepView({
          activationId: "a1",
          authError: null,
          data: {
            status: "paid",
            email: "u@example.com",
          } as OnboardingActivationResponseDto,
          showPollTimeout: false,
          lockedEmail: "locked@example.com",
        }),
      ).toEqual({ kind: "paid", emailLine: "locked@example.com" });

      expect(
        resolveActivationStatusStepView({
          activationId: "a1",
          authError: null,
          data: undefined,
          showPollTimeout: false,
          lockedEmail: "x@y.com",
        }),
      ).toEqual({ kind: "awaiting_payment", emailLine: "x@y.com" });
    });
  });

  describe("formatOnboardingActivationAuthSessionError", () => {
    it("returns default message for non-axios errors", () => {
      expect(
        formatOnboardingActivationAuthSessionError(new Error("fail")),
      ).toBe(ACTIVATION_STATUS_STEP_COPY.error.defaultMessage);
    });

    it("returns API message from axios error when present", () => {
      const err = new AxiosError("bad");
      err.response = {
        data: { message: "Session denied" },
      } as AxiosError["response"];
      expect(formatOnboardingActivationAuthSessionError(err)).toBe(
        "Session denied",
      );
    });
  });
});
