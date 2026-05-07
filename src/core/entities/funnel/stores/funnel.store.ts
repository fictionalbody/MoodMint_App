import { create } from "zustand";
import { persist } from "zustand/middleware";

import type {
  FunnelFlowConfig,
  FunnelFormData,
  FunnelInputData,
  FunnelSubmission,
  UtmParams,
} from "../types/funnel.types";

export interface FunnelStoreState {
  // ── Navigation ──
  currentIndex: number;
  flowName: string;
  isCompleted: boolean;

  // ── Data (generic — no hardcoded fields like email/plan) ──
  formData: FunnelFormData;
  inputData: FunnelInputData;

  // ── Meta ──
  utm: UtmParams;
  funnelStartedAt: string | null;

  /** Paid onboarding activation (persisted for checkout + polling recovery). */
  onboardingActivationId: string | null;
  onboardingLockedEmail: string | null;
  /** Session-only: 409 on create — show conflict UI on email step. */
  onboardingEmailConflict: boolean;

  // ── Actions ──
  setCurrentIndex: (i: number) => void;
  updateFormData: (stepId: string, values: Record<string, boolean>) => void;
  updateInputData: (stepId: string, value: string) => void;
  setUtm: (utm: UtmParams) => void;
  setFunnelStartedAt: (ts: string) => void;
  setFlowName: (name: string) => void;
  setOnboardingActivation: (id: string, email: string) => void;
  clearOnboardingActivation: () => void;
  setOnboardingEmailConflict: (value: boolean) => void;
  complete: () => void;
  reset: () => void;

  getSubmissionObject: (config: FunnelFlowConfig) => FunnelSubmission;
}

function flattenFormData(
  formData: FunnelFormData
): Record<string, string | string[]> {
  const result: Record<string, string | string[]> = {};
  for (const [stepId, values] of Object.entries(formData)) {
    const selected = Object.keys(values).filter((k) => values[k]);
    if (selected.length === 1) {
      result[stepId] = selected[0];
    } else if (selected.length > 1) {
      result[stepId] = selected;
    }
  }
  return result;
}

/**
 * Creates a funnel store instance with persistence.
 *
 * @param storageKey - localStorage key for persistence
 * @param options - Optional behaviour for paid-onboarding flows
 */
export interface CreateFunnelStoreOptions {
  /**
   * When set, editing this input step clears persisted paid activation if the
   * normalized value diverges from `onboardingLockedEmail`. Omit for funnels
   * that do not use activation locking.
   */
  activationLockedEmailStepId?: string;
}

export function createFunnelStore(
  storageKey: string,
  options?: CreateFunnelStoreOptions,
) {
  const activationLockedEmailStepId = options?.activationLockedEmailStepId;

  return create<FunnelStoreState>()(
    persist(
      (set, get) => ({
        currentIndex: 0,
        formData: {},
        inputData: {},
        flowName: "default",
        isCompleted: false,
        utm: {},
        funnelStartedAt: null,
        onboardingActivationId: null,
        onboardingLockedEmail: null,
        onboardingEmailConflict: false,

        setCurrentIndex: (currentIndex) => set({ currentIndex }),

        updateFormData: (stepId, values) =>
          set((state) => ({
            formData: { ...state.formData, [stepId]: values },
          })),

        updateInputData: (stepId, value) =>
          set((state) => {
            const nextInput = { ...state.inputData, [stepId]: value };
            let onboardingActivationId = state.onboardingActivationId;
            let onboardingLockedEmail = state.onboardingLockedEmail;
            let onboardingEmailConflict = state.onboardingEmailConflict;

            if (
              activationLockedEmailStepId !== undefined &&
              stepId === activationLockedEmailStepId
            ) {
              const nextNorm = value.trim().toLowerCase();
              if (
                onboardingActivationId &&
                onboardingLockedEmail &&
                nextNorm !== onboardingLockedEmail
              ) {
                onboardingActivationId = null;
                onboardingLockedEmail = null;
              }
              onboardingEmailConflict = false;
            }

            return {
              inputData: nextInput,
              onboardingActivationId,
              onboardingLockedEmail,
              onboardingEmailConflict,
            };
          }),

        setUtm: (utm) => set({ utm }),
        setFunnelStartedAt: (funnelStartedAt) => set({ funnelStartedAt }),
        setFlowName: (flowName) => set({ flowName }),

        setOnboardingActivation: (id, email) =>
          set({
            onboardingActivationId: id,
            onboardingLockedEmail: email.trim().toLowerCase(),
          }),

        clearOnboardingActivation: () =>
          set({
            onboardingActivationId: null,
            onboardingLockedEmail: null,
          }),

        setOnboardingEmailConflict: (onboardingEmailConflict) =>
          set({ onboardingEmailConflict }),

        complete: () => set({ isCompleted: true }),

        reset: () =>
          set({
            currentIndex: 0,
            formData: {},
            inputData: {},
            isCompleted: false,
            funnelStartedAt: null,
            onboardingActivationId: null,
            onboardingLockedEmail: null,
            onboardingEmailConflict: false,
          }),

        getSubmissionObject: (_config) => {
          const { flowName, utm, formData, inputData } = get();
          return {
            flowName,
            completedAt: new Date().toISOString(),
            utm,
            answers: flattenFormData(formData),
            inputs: { ...inputData },
          };
        },
      }),
      {
        name: storageKey,
        partialize: (state) => ({
          currentIndex: state.currentIndex,
          formData: state.formData,
          inputData: state.inputData,
          flowName: state.flowName,
          isCompleted: state.isCompleted,
          utm: state.utm,
          funnelStartedAt: state.funnelStartedAt,
          onboardingActivationId: state.onboardingActivationId,
          onboardingLockedEmail: state.onboardingLockedEmail,
        }),
      }
    )
  );
}
