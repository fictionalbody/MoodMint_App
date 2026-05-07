// ── UTM ──────────────────────────────────────────────────────

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

// ── Content Personalization ──────────────────────────────────

/**
 * Condition object for content rules.
 * Keys are step IDs, values are arrays of accepted answer values.
 * ALL keys must match (AND), ANY value within a key matches (OR).
 *
 * Example: { tiredness: ["strongly_agree", "agree"], energy_day: ["no_energy"] }
 * Means: user selected "strongly_agree" OR "agree" on tiredness
 *        AND "no_energy" on energy_day.
 */
export interface ContentRuleCondition {
  [stepId: string]: string[];
}

export interface ContentOverride {
  title?: string;
  description?: string;
  img?: string;
}

export interface ContentRule {
  when: ContentRuleCondition;
  content: ContentOverride;
}

// ── Analytics ────────────────────────────────────────────────

/** Per-step analytics config. Fires in addition to global auto-tracking. */
export interface StepAnalyticsConfig {
  /** Custom event name fired when step is shown */
  viewEvent?: string;
  /** Custom event name fired when step is completed */
  completeEvent?: string;
  /** Extra properties attached to every event from this step */
  customProps?: Record<string, unknown>;
}

// ── Options ──────────────────────────────────────────────────

export type FunnelOptionType = "default" | "checkable";

export interface FunnelOption {
  type: FunnelOptionType;
  label: string;
  subLabel?: string;
  icon?: string;
  value: string;
  isRecommended?: boolean;
}

// ── Base Step ────────────────────────────────────────────────

/**
 * Base interface for all funnel step types.
 * To add a new step type:
 *   1. Create an interface extending FunnelBaseStep
 *   2. Add it to AnyFunnelStep union
 *   3. Register a renderer via registerStepRenderer()
 */
export interface FunnelBaseStep {
  id: string;
  type: string;
  /** Per-step analytics events (fires in addition to global tracking). */
  analytics?: StepAnalyticsConfig;
  /** Content personalization rules. First matching rule wins. */
  contentRules?: ContentRule[];
  /** Fallback content when no contentRule matches. */
  fallback?: ContentOverride;
  /** When true, the default Continue button is hidden for this step. */
  hideContinueButton?: boolean;
}

// ── Step Types ───────────────────────────────────────────────

/** Static screen — content lives inside a registered component. */
export interface FunnelScreenStep extends FunnelBaseStep {
  type: "screen";
  title?: string;
  description?: string;
}

/** Quiz step with selectable options (single or multi-select). */
export interface FunnelOptionStep extends FunnelBaseStep {
  type: "option";
  title: string;
  description?: string;
  options: FunnelOption[];
}

/** Informational/feedback screen between quiz steps. Supports contentRules. */
export interface FunnelFeedbackStep extends FunnelBaseStep {
  type: "feedback";
  title: string;
  description?: string;
  img?: string;
}

/** Text input step (email, name, etc.). Value stored in inputData. */
export interface FunnelInputStep extends FunnelBaseStep {
  type: "input";
  inputType: "email" | "text" | "name";
  title: string;
  description?: string;
  placeholder?: string;
  /** Key in inputData to store the value under. Defaults to step id. */
  fieldKey?: string;
  validation?: {
    required?: boolean;
    /** Regex pattern string */
    pattern?: string;
    /** Validation error message */
    message?: string;
  };
}

/** Paywall step — plan selection + payment trigger. */
export interface PaywallPlan {
  id: string;
  /** Display name — fetched from provider if not set */
  name?: string;
  interval: "monthly" | "yearly";
  /** Display price, e.g. "$9.99/mo" — fetched from provider if not set */
  price?: string;
  /** Additional price info, e.g. "billed as $59.99/year" */
  priceNote?: string;
  trialDays?: number;
  /** Payment provider price ID (e.g. Paddle price ID) */
  providerPriceId: string;
  badge?: string;
}

export interface FunnelPaywallStep extends FunnelBaseStep {
  type: "paywall";
  title: string;
  description?: string;
  plans: PaywallPlan[];
  trialText?: string;
  defaultSelectedPlanId?: string;
}

/** Social proof step — reviews and ratings display. */
export interface SocialProofReview {
  author: string;
  rating: number;
  text: string;
  avatar?: string;
}

export interface FunnelSocialProofStep extends FunnelBaseStep {
  type: "social-proof";
  title: string;
  description?: string;
  reviews: SocialProofReview[];
  overallRating?: number;
  totalReviews?: number;
}

/** Personal summary step — shows calculating animation + personalized results. */
export interface FunnelPersonalSummaryStep extends FunnelBaseStep {
  type: "personal-summary";
  calculatingTitle: string;
  title: string;
  description?: string;
}

/** Post-checkout activation status — polling until paid / failure. */
export interface FunnelActivationStatusStep extends FunnelBaseStep {
  type: "activation-status";
  title?: string;
  description?: string;
}

// ── Union ────────────────────────────────────────────────────

export type AnyFunnelStep =
  | FunnelScreenStep
  | FunnelOptionStep
  | FunnelFeedbackStep
  | FunnelInputStep
  | FunnelPaywallStep
  | FunnelSocialProofStep
  | FunnelPersonalSummaryStep
  | FunnelActivationStatusStep;

// ── Flow Config ──────────────────────────────────────────────

export interface FunnelFlowConfig {
  name: string;
  /** Config version for CMS cache invalidation */
  version?: string;
  steps: AnyFunnelStep[];
}

// ── Submission ───────────────────────────────────────────────

/** Aggregated funnel result, ready to send to backend. */
export interface FunnelSubmission {
  flowName: string;
  completedAt: string;
  utm: UtmParams;
  /** Flattened option selections: stepId → single value or array of values */
  answers: Record<string, string | string[]>;
  /** Text input values: stepId/fieldKey → string */
  inputs: Record<string, string>;
}

// ── Store ────────────────────────────────────────────────────

export type FunnelFormData = Record<string, Record<string, boolean>>;
export type FunnelInputData = Record<string, string>;
