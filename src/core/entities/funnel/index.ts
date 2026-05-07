// ── Types ────────────────────────────────────────────────────
export type {
  AnyFunnelStep,
  ContentOverride,
  ContentRule,
  ContentRuleCondition,
  FunnelBaseStep,
  FunnelFeedbackStep,
  FunnelFlowConfig,
  FunnelFormData,
  FunnelInputData,
  FunnelInputStep,
  FunnelOption,
  FunnelOptionStep,
  FunnelOptionType,
  FunnelPaywallStep,
  FunnelPersonalSummaryStep,
  FunnelScreenStep,
  FunnelSocialProofStep,
  FunnelActivationStatusStep,
  FunnelSubmission,
  PaywallPlan,
  SocialProofReview,
  StepAnalyticsConfig,
  UtmParams,
} from "./types/funnel.types";

export { isOptionStep, isFeedbackWithImg } from "./types/funnel.guards";

// ── Store ────────────────────────────────────────────────────
export { createFunnelStore } from "./stores/funnel.store";
export type {
  CreateFunnelStoreOptions,
  FunnelStoreState,
} from "./stores/funnel.store";

// ── Hooks ────────────────────────────────────────────────────
export { useFunnelNavigation } from "./hooks/use-funnel-navigation.hook";
export { useFunnelAnalytics } from "./hooks/use-funnel-analytics.hook";

// ── Services ────────────────────────────────────────────────
export { FunnelAnalytics } from "./services/analytics.service";
export { parseUtmParams, hasUtmParams } from "./services/utm.service";
export { resolveStepContent, matchCondition } from "./services/content-resolver";

// ── Providers ────────────────────────────────────────────────
export { useFlowConfig } from "./providers/use-flow-config.hook";

// ── Utils ────────────────────────────────────────────────────
export {
  registerStepRenderer,
  renderFunnelStep,
  hasStepRenderer,
  clearStepRenderers,
} from "./utils/step-registry";
export type { StepRenderCtx, StepRenderer, StepTypeMap } from "./utils/step-registry";
export { preloadImages, extractFlowImages } from "./utils/image-preload";
export { formDataToAnswers } from "./utils/formDataToAnswers";
