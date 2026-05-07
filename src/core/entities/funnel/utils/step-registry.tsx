import type {
  AnyFunnelStep,
  ContentOverride,
  FunnelFeedbackStep,
  FunnelFlowConfig,
  FunnelFormData,
  FunnelInputData,
  FunnelInputStep,
  FunnelOptionStep,
  FunnelPaywallStep,
  FunnelPersonalSummaryStep,
  FunnelScreenStep,
  FunnelSocialProofStep,
  FunnelActivationStatusStep,
} from "../types/funnel.types";

// ── Render Context ───────────────────────────────────────────

/** Context passed to every step renderer. */
export interface StepRenderCtx {
  formData: FunnelFormData;
  inputData: FunnelInputData;
  flowConfig: FunnelFlowConfig;
  /** All steps in the current flow — used for human-readable answer mapping. */
  steps: AnyFunnelStep[];
  stepDirection: "forward" | "backward";
  animClass: string;
  /** Pre-resolved content from contentRules (if any matched). */
  resolvedContent: ContentOverride | null;
  /** Navigate funnel to first step with this id (e.g. conflict recovery). */
  jumpToStepById: (stepId: string) => void;
  /** True after POST activation returned 409 — show email-step conflict UI. */
  onboardingEmailConflict: boolean;
  onChangeOption: (
    stepId: string,
  ) => (value: string, type: "default" | "checkable") => void;
  onChangeInput: (stepId: string) => (value: string) => void;
  onSelectPlan: (planId: string) => void;
  setOnBeforeContinue: (fn: (() => Promise<void>) | null) => void;
  /** Prefer loading over disabling Continue (conversion / UX policy). */
  setContinueButtonLoading: (loading: boolean) => void;
  onContinue: () => Promise<void>;
  onComplete: () => void;
}

// ── Step Type Map ────────────────────────────────────────────

/**
 * Maps step type string literals to their concrete interfaces.
 * Extend this when adding new step types.
 */
export interface StepTypeMap {
  screen: FunnelScreenStep;
  option: FunnelOptionStep;
  feedback: FunnelFeedbackStep;
  input: FunnelInputStep;
  paywall: FunnelPaywallStep;
  "social-proof": FunnelSocialProofStep;
  "personal-summary": FunnelPersonalSummaryStep;
  "activation-status": FunnelActivationStatusStep;
}

// ── Registry ─────────────────────────────────────────────────

export type StepRenderer<S extends AnyFunnelStep = AnyFunnelStep> = (
  step: S,
  ctx: StepRenderCtx,
) => React.ReactNode;

const STEP_RENDERERS = new Map<string, StepRenderer>();

/**
 * Register a renderer for a step type.
 * The renderer callback receives the correctly narrowed step type.
 *
 * @example
 * registerStepRenderer("option", (step, ctx) => {
 *   // `step` is FunnelOptionStep here — no cast needed
 *   step.options.map(...)
 * });
 */
export function registerStepRenderer<T extends keyof StepTypeMap>(
  type: T,
  renderer: StepRenderer<StepTypeMap[T]>,
): void {
  STEP_RENDERERS.set(type, renderer as StepRenderer);
}

/**
 * Render a funnel step using the registered renderer for its type.
 * Returns null with a console warning if no renderer is registered.
 */
export function renderFunnelStep(
  step: AnyFunnelStep,
  ctx: StepRenderCtx,
): React.ReactNode {
  const renderer = STEP_RENDERERS.get(step.type);
  if (!renderer) {
    console.warn(
      `[Funnel] No renderer registered for step type="${step.type}" (id="${step.id}")`,
    );
    return null;
  }
  return renderer(step, ctx);
}

/**
 * Check if a renderer is registered for a given step type.
 * Useful for validation during config loading.
 */
export function hasStepRenderer(type: string): boolean {
  return STEP_RENDERERS.has(type);
}

/**
 * Clear all registered renderers. Useful for testing.
 */
export function clearStepRenderers(): void {
  STEP_RENDERERS.clear();
}
