import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState } from "react";
import { message } from "antd";

import { baseAPI } from "@/core/api";
import { onboardingActivationStatusQueryKey } from "@/core/constants";
import { tokenUtils } from "@/utils";
import type { OnboardingActivationResponseDto } from "@/generated-base-api/data-contracts";
import { useOnboardingFunnelStore } from "../../../onboarding-funnel.store";
import {
  ACTIVATION_STATUS_POLL_MS,
  ACTIVATION_STATUS_POLL_WINDOW_MS,
} from "../onboarding-activation-status-step.constants";
import { ACTIVATION_STATUS_STEP_COPY } from "../onboarding-activation-status-step.copy";
import {
  formatOnboardingActivationAuthSessionError,
  resolveActivationRefetchIntervalMs,
  resolveActivationStatusStepView,
  shouldShowActivationPollTimeoutUi,
} from "../onboarding-activation-status-step.model";
import type {
  ActivationStatusStepHeader,
  ActivationStatusStepView,
  OnboardingActivationStatusStepProps,
} from "../onboarding-activation-status-step.types";

export interface UseOnboardingActivationStatusStepResult {
  view: ActivationStatusStepView;
  stepHeader: ActivationStatusStepHeader;
  actions: {
    changeEmail: () => void;
    checkAgain: () => void;
  };
}

export function useOnboardingActivationStatusStep({
  step,
  title,
  description,
  lockedEmail,
  jumpToStepById,
  setOnBeforeContinue,
}: OnboardingActivationStatusStepProps): UseOnboardingActivationStatusStepResult {
  const queryClient = useQueryClient();
  const activationId = useOnboardingFunnelStore(
    (s) => s.onboardingActivationId,
  );
  const clearOnboardingActivation = useOnboardingFunnelStore(
    (s) => s.clearOnboardingActivation,
  );
  const [pollExpired, setPollExpired] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setTimeout(
      () => setPollExpired(true),
      ACTIVATION_STATUS_POLL_WINDOW_MS,
    );
    return () => window.clearTimeout(id);
  }, []);

  const statusQueryKey = activationId
    ? onboardingActivationStatusQueryKey(activationId)
    : (["onboardingActivation", "disabled"] as const);

  const { data, isError, isFetching } = useQuery({
    queryKey: statusQueryKey,
    queryFn: async (): Promise<OnboardingActivationResponseDto> => {
      if (!activationId) throw new Error("No activation id");
      const res = await baseAPI.getOnboardingActivationStatus(activationId);
      return res.data;
    },
    enabled: Boolean(activationId),
    retry: 2,
    refetchInterval: (query) =>
      resolveActivationRefetchIntervalMs(
        pollExpired,
        query.state.status === "error",
        query.state.data,
        ACTIVATION_STATUS_POLL_MS,
      ),
  });

  const establishAuthSession = useCallback(async () => {
    if (!activationId) return;
    try {
      const res =
        await baseAPI.createOnboardingActivationAuthSession(activationId);
      tokenUtils.login(res.data.access_token);
      clearOnboardingActivation();
      queryClient.removeQueries({
        queryKey: onboardingActivationStatusQueryKey(activationId),
      });
    } catch (e) {
      setAuthError(formatOnboardingActivationAuthSessionError(e));
      throw e;
    }
  }, [activationId, clearOnboardingActivation, queryClient]);

  const showPollTimeout = shouldShowActivationPollTimeoutUi({
    isError,
    pollExpired,
    isFetching,
    data,
  });

  const view = useMemo(
    () =>
      resolveActivationStatusStepView({
        activationId,
        authError,
        data,
        showPollTimeout,
        lockedEmail,
      }),
    [activationId, authError, data, lockedEmail, showPollTimeout],
  );

  const stepHeader: ActivationStatusStepHeader = useMemo(
    () => ({
      title: title ?? step.title ?? ACTIVATION_STATUS_STEP_COPY.defaultActivationTitle,
      subtitle: description ?? step.description,
    }),
    [description, step.description, step.title, title],
  );

  const changeEmail = useCallback(() => {
    clearOnboardingActivation();
    jumpToStepById("email");
  }, [clearOnboardingActivation, jumpToStepById]);

  const checkAgain = useCallback(() => {
    if (!activationId) return;
    void queryClient.invalidateQueries({
      queryKey: onboardingActivationStatusQueryKey(activationId),
    });
  }, [activationId, queryClient]);

  useEffect(() => {
    if (typeof setOnBeforeContinue !== "function") {
      if (import.meta.env.DEV) {
        console.warn(
          "[Onboarding] activation-status: setOnBeforeContinue missing from funnel context (hard refresh if this persists)",
        );
      }
      return;
    }

    if (!activationId || authError) {
      setOnBeforeContinue(null);
      return () => setOnBeforeContinue(null);
    }

    if (data?.status === "claimed" || data?.status === "superseded") {
      setOnBeforeContinue(null);
      return () => setOnBeforeContinue(null);
    }

    if (showPollTimeout) {
      setOnBeforeContinue(null);
      return () => setOnBeforeContinue(null);
    }

    if (data?.status === "paid") {
      setOnBeforeContinue(async () => {
        await establishAuthSession();
      });
      return () => setOnBeforeContinue(null);
    }

    setOnBeforeContinue(async () => {
      message.warning(ACTIVATION_STATUS_STEP_COPY.continueGate.waitWarning);
      throw new Error("Payment not confirmed yet");
    });
    return () => setOnBeforeContinue(null);
  }, [
    activationId,
    authError,
    data?.status,
    establishAuthSession,
    setOnBeforeContinue,
    showPollTimeout,
  ]);

  return {
    view,
    stepHeader,
    actions: {
      changeEmail,
      checkAgain,
    },
  };
}
