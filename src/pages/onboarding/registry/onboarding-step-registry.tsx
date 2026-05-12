import clsx from "clsx";
import { Alert } from "antd";
import { Link } from "react-router-dom";

import { APP_URLS } from "@/configs";
import { registerStepRenderer } from "@/core/entities/funnel";
import type {
  FunnelActivationStatusStep,
  FunnelPaywallStep,
  StepRenderCtx,
} from "@/core/entities/funnel";
import { resolveCheckoutEmailFromInputs } from "@/utils/email-format";
import {
  EmailPrivacyNotice,
  OnboardingActivationStatusStep,
  OnboardingAiFeedback,
  OnboardingInitStep,
  OnboardingInputStep,
  OnboardingInstructionStep,
  OnboardingPaywallStep,
  OnboardingPlanStep,
  OnboardingPraiseStep,
  OnboardingSocialProofStep,
  OnboardingSummaryStep,
  OnboardingWhatGetStep,
  OnbordingOptionsStep,
} from "../components";
import { ONBOARDING_EMAIL_STEP_ID } from "../constants/onboarding-funnel.constants";
import { useOnboardingFunnelStore } from "../onboarding-funnel.store";

/**
 * Screen component registry — maps step.id to a React component.
 * To add a new screen: register the component here + add to flow config.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SCREEN_REGISTRY: Record<string, React.ComponentType<any>> = {
  init: OnboardingInitStep,
  praise: OnboardingPraiseStep,
  plan: OnboardingPlanStep,
  whatGet: OnboardingWhatGetStep,
  instruction: OnboardingInstructionStep,
};

function PaywallWithActivation({
  step,
  ctx,
}: {
  step: FunnelPaywallStep;
  ctx: StepRenderCtx;
}) {
  const activationId = useOnboardingFunnelStore((s) => s.onboardingActivationId);
  const email = resolveCheckoutEmailFromInputs(
    ctx.inputData,
    ONBOARDING_EMAIL_STEP_ID,
  );

  return (
    <OnboardingPaywallStep
      key={step.id}
      title={ctx.resolvedContent?.title ?? step.title}
      description={ctx.resolvedContent?.description ?? step.description}
      plans={step.plans}
      trialText={step.trialText}
      selectedPlanId={ctx.inputData[step.id]}
      email={email}
      activationId={activationId}
      formData={ctx.formData}
      steps={ctx.steps}
      onSelectPlan={ctx.onSelectPlan}
      setOnBeforeContinue={ctx.setOnBeforeContinue}
      onContinue={ctx.onContinue}
    />
  );
}

function ActivationStatusWithStore({
  step,
  ctx,
}: {
  step: FunnelActivationStatusStep;
  ctx: StepRenderCtx;
}) {
  const lockedEmail = useOnboardingFunnelStore(
    (s) =>
      s.inputData[ONBOARDING_EMAIL_STEP_ID] ?? s.onboardingLockedEmail ?? undefined,
  );

  return (
    <OnboardingActivationStatusStep
      key={step.id}
      step={step}
      title={ctx.resolvedContent?.title ?? step.title}
      description={ctx.resolvedContent?.description ?? step.description}
      lockedEmail={lockedEmail}
      jumpToStepById={ctx.jumpToStepById}
      setOnBeforeContinue={ctx.setOnBeforeContinue}
    />
  );
}

/**
 * Register all onboarding step renderers in the funnel registry.
 * Runs on module load and on Vite HMR so dev never keeps a stale renderer closure.
 */
export function initOnboardingRenderers(): void {
  registerStepRenderer("screen", (step, ctx) => {
    const Component = SCREEN_REGISTRY[step.id];
    if (!Component) {
      console.warn(
        `[Onboarding] No screen component registered for id="${step.id}"`,
      );
      return null;
    }
    return (
      <Component
        key={step.id}
        step={step}
        title={ctx.resolvedContent?.title ?? step.title}
        description={ctx.resolvedContent?.description ?? step.description}
        onComplete={ctx.onComplete}
      />
    );
  });

  registerStepRenderer("option", (step, ctx) => (
    <OnbordingOptionsStep
      key={step.id}
      className={clsx(ctx.animClass)}
      title={ctx.resolvedContent?.title ?? step.title}
      description={ctx.resolvedContent?.description ?? step.description}
      onClick={ctx.onChangeOption(step.id)}
      options={step.options.map((opt) => ({
        title: opt.label,
        subTitle: opt.subLabel,
        value: opt.value,
        icon: opt.icon,
        type: opt.type,
        checked: !!ctx.formData[step.id]?.[opt.value],
        isRecommended: opt.isRecommended,
      }))}
    />
  ));

  registerStepRenderer("feedback", (step, ctx) => (
    <OnboardingAiFeedback
      key={step.id}
      step={step}
      staticTitle={ctx.resolvedContent?.title ?? step.title}
      staticDescription={
        ctx.resolvedContent?.description ?? step.description ?? ""
      }
      formData={ctx.formData}
      steps={ctx.steps}
    />
  ));

  registerStepRenderer("input", (step, ctx) => {
    const fieldKey = step.fieldKey ?? step.id;
    const showConflict =
      step.id === "email" && ctx.onboardingEmailConflict;

    return (
      <div key={step.id}>
        {showConflict ? (
          <Alert
            style={{ marginBottom: 16 }}
            type="warning"
            showIcon
            message={
              <>
                This email is already registered.{" "}
                <Link to={APP_URLS.login}>Sign in</Link> or use a different
                email address.
              </>
            }
          />
        ) : null}
        <OnboardingInputStep
          title={ctx.resolvedContent?.title ?? step.title}
          description={ctx.resolvedContent?.description ?? step.description}
          placeholder={step.placeholder}
          inputType={step.inputType}
          value={ctx.inputData[fieldKey] ?? ""}
          onChange={ctx.onChangeInput(fieldKey)}
          validation={step.validation}
          setOnBeforeContinue={ctx.setOnBeforeContinue}
          footer={
            step.inputType === "email" ? <EmailPrivacyNotice /> : undefined
          }
        />
      </div>
    );
  });

  registerStepRenderer("paywall", (step, ctx) => (
    <PaywallWithActivation step={step} ctx={ctx} />
  ));

  registerStepRenderer("social-proof", (step, ctx) => (
    <OnboardingSocialProofStep
      key={step.id}
      title={ctx.resolvedContent?.title ?? step.title}
      description={ctx.resolvedContent?.description ?? step.description}
      reviews={step.reviews}
      overallRating={step.overallRating}
      totalReviews={step.totalReviews}
    />
  ));

  registerStepRenderer("personal-summary", (step, ctx) => (
    <OnboardingSummaryStep
      key="personal-summary"
      step={step}
      formData={ctx.formData}
      steps={ctx.steps}
      flowConfig={ctx.flowConfig}
      className={ctx.animClass}
      setContinueButtonLoading={ctx.setContinueButtonLoading}
      jumpToStepById={ctx.jumpToStepById}
    />
  ));

  registerStepRenderer("activation-status", (step, ctx) => (
    <ActivationStatusWithStore step={step as FunnelActivationStatusStep} ctx={ctx} />
  ));
}

initOnboardingRenderers();

if (import.meta.hot) {
  import.meta.hot.accept(() => {
    initOnboardingRenderers();
  });
}
