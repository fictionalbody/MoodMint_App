import clsx from "clsx";

import { registerStepRenderer } from "@/core/entities/funnel";
import {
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

/**
 * Initialize all onboarding step renderers.
 * Must be called once before rendering the funnel.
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
    return (
      <OnboardingInputStep
        key={step.id}
        title={ctx.resolvedContent?.title ?? step.title}
        description={ctx.resolvedContent?.description ?? step.description}
        placeholder={step.placeholder}
        inputType={step.inputType}
        value={ctx.inputData[fieldKey] ?? ""}
        onChange={ctx.onChangeInput(fieldKey)}
      />
    );
  });

  registerStepRenderer("paywall", (step, ctx) => {
    const email =
      ctx.inputData["email"] ??
      Object.values(ctx.inputData).find((v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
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
        formData={ctx.formData}
        steps={ctx.steps}
        onSelectPlan={ctx.onSelectPlan}
        setOnBeforeContinue={ctx.setOnBeforeContinue}
        onContinue={ctx.onContinue}
      />
    );
  });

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
      className={ctx.animClass}
      setContinueButtonDisabled={ctx.setContinueButtonDisabled}
    />
  ));
}
