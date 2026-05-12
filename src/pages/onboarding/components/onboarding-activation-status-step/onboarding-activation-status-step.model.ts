import { isAxiosError } from "axios";

import type { OnboardingActivationResponseDto } from "@/generated-base-api/data-contracts";
import { shouldShowPollTimeoutUi } from "@/core/shared/payment-verification";

import { ACTIVATION_STATUS_STEP_COPY } from "./onboarding-activation-status-step.copy";
import type { ActivationStatusStepView } from "./onboarding-activation-status-step.types";

export function resolveActivationRefetchIntervalMs(
  pollExpired: boolean,
  isError: boolean,
  data: OnboardingActivationResponseDto | undefined,
  pollMs: number,
): number | false {
  if (pollExpired || isError) return false;
  const status = data?.status;
  if (status === "paid" || status === "claimed" || status === "superseded") {
    return false;
  }
  return pollMs;
}

export function shouldShowActivationPollTimeoutUi(options: {
  isError: boolean;
  pollExpired: boolean;
  isFetching: boolean;
  data: OnboardingActivationResponseDto | undefined;
}): boolean {
  const { data, ...rest } = options;
  const isTerminalStatus = data !== undefined && data.status !== "created";
  return shouldShowPollTimeoutUi({ ...rest, isTerminalStatus });
}

export interface ResolveActivationStatusStepViewInput {
  activationId: string | null;
  authError: string | null;
  data: OnboardingActivationResponseDto | undefined;
  showPollTimeout: boolean;
  lockedEmail?: string;
}

export function resolveActivationStatusStepView(
  input: ResolveActivationStatusStepViewInput,
): ActivationStatusStepView {
  const emailLine = input.lockedEmail ?? input.data?.email ?? "";

  if (!input.activationId) {
    return { kind: "error", message: ACTIVATION_STATUS_STEP_COPY.error.defaultMessage, canChangeEmail: true };
  }
  if (input.authError) {
    return { kind: "error", message: input.authError, canChangeEmail: false };
  }
  if (input.data?.status === "claimed") {
    return { kind: "error", message: ACTIVATION_STATUS_STEP_COPY.error.claimedMessage, canChangeEmail: true };
  }
  if (input.data?.status === "superseded") {
    return { kind: "error", message: ACTIVATION_STATUS_STEP_COPY.error.supersededMessage, canChangeEmail: false };
  }
  if (input.showPollTimeout) {
    return { kind: "timeout" };
  }
  if (input.data?.status === "paid") {
    return { kind: "paid", emailLine };
  }
  return { kind: "awaiting_payment", emailLine };
}

export function formatOnboardingActivationAuthSessionError(
  error: unknown,
): string {
  if (isAxiosError(error) && error.response?.data) {
    const m = (error.response.data as { message?: string }).message;
    if (typeof m === "string") return m;
  }
  return ACTIVATION_STATUS_STEP_COPY.error.defaultMessage;
}
