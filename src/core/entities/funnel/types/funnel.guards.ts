import type {
  AnyFunnelStep,
  FunnelFeedbackStep,
  FunnelOptionStep,
} from "./funnel.types";

export function isOptionStep(step: AnyFunnelStep): step is FunnelOptionStep {
  return step.type === "option";
}

export function isFeedbackWithImg(
  step: AnyFunnelStep
): step is FunnelFeedbackStep & { img: string } {
  return step.type === "feedback" && "img" in step && !!step.img;
}
