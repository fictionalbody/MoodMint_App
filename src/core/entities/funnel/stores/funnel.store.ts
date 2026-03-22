import { create } from "zustand";
import { persist } from "zustand/middleware";

import type {
  FunnelFlowConfig,
  FunnelFormData,
  FunnelInputData,
  FunnelSubmission,
  UtmParams,
} from "../types/funnel.types";

interface FunnelState {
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

  // ── Actions ──
  setCurrentIndex: (i: number) => void;
  updateFormData: (stepId: string, values: Record<string, boolean>) => void;
  updateInputData: (stepId: string, value: string) => void;
  setUtm: (utm: UtmParams) => void;
  setFunnelStartedAt: (ts: string) => void;
  setFlowName: (name: string) => void;
  complete: () => void;
  reset: () => void;

  /**
   * Build the submission object from current state + flow config.
   * Config is needed to identify which inputData keys correspond to email, name, etc.
   */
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
 */
export function createFunnelStore(storageKey: string) {
  return create<FunnelState>()(
    persist(
      (set, get) => ({
        currentIndex: 0,
        formData: {},
        inputData: {},
        flowName: "default",
        isCompleted: false,
        utm: {},
        funnelStartedAt: null,

        setCurrentIndex: (currentIndex) => set({ currentIndex }),

        updateFormData: (stepId, values) =>
          set((state) => ({
            formData: { ...state.formData, [stepId]: values },
          })),

        updateInputData: (stepId, value) =>
          set((state) => ({
            inputData: { ...state.inputData, [stepId]: value },
          })),

        setUtm: (utm) => set({ utm }),
        setFunnelStartedAt: (funnelStartedAt) => set({ funnelStartedAt }),
        setFlowName: (flowName) => set({ flowName }),

        complete: () => set({ isCompleted: true }),

        reset: () =>
          set({
            currentIndex: 0,
            formData: {},
            inputData: {},
            isCompleted: false,
            funnelStartedAt: null,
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
        }),
      }
    )
  );
}
