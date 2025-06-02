import * as amplitude from "@amplitude/analytics-browser";

import { Button, Col, Row } from "antd";
import { ONBORDING_FLOW, OnboardingOptionType } from "./onboarding.page.const";
import {
  OnboardingInitStep,
  OnboardingInstructionStep,
  OnboardingPlanStep,
  OnboardingPraiseStep,
  OnboardingSummaryStep,
  OnboardingWhatGetStep,
  OnbordingFeedbackStep,
  OnbordingOptionsStep,
  Stepper,
} from "./components";
import { useEffect, useState } from "react";

import clsx from "clsx";
import { generalHooks } from "@/core/shared/general";
import { useStyles } from "./onboarding.page.styles";

type OnboardingStep =
  | "init"
  | "quiz"
  | "summary"
  | "praise"
  | "plan"
  | "whatGet"
  | "instruction";
type TFormData = {
  // key = step id, [] = id values
  [key: string]: Record<string, boolean>;
};
export function trackOnboardingStep(stepId: string, selectedValues: string[]) {
  amplitude.track("onboarding_step_completed", {
    step_id: stepId,
    selected_values: selectedValues,
  });
}
const defaultFormData: TFormData = {};
export const OnboardingPage: React.FC = () => {
  const classes = useStyles();
  const [onboardingStep, setOnboardingStep] = useState<OnboardingStep>("init");
  const [quizForm, setQuizForm] = useState<TFormData>(defaultFormData);
  const [indxCurrentQuizStep, setIndxCurrentQuizStep] = useState(0);
  generalHooks.useScrollToTop(indxCurrentQuizStep);
  const [pendingStep, setPendingStep] = useState<number | null>(null);
  const [stepDirection, setStepDirection] = useState<"forward" | "backward">(
    "forward"
  );
  const onChangeOption =
    (stepId: string) => (value: string, type: OnboardingOptionType) => {
      setQuizForm((prev) => {
        if (type === "default") {
          trackOnboardingStep(stepId, [value]);
          return {
            ...prev,
            [stepId]: { [value]: true },
          };
        }
        return {
          ...prev,
          [stepId]: {
            ...prev[stepId],
            [value]: !prev[stepId]?.[value],
          },
        };
      });

      if (type === "default") {
        const nextStepIndex = indxCurrentQuizStep + 1;
        if (nextStepIndex < ONBORDING_FLOW.steps.length) {
          setTimeout(() => setIndxCurrentQuizStep(nextStepIndex), 200);
        } else {
          setStep("summary");
        }
      }
    };
  useEffect(() => {
    if (pendingStep !== null) {
      const timer = setTimeout(() => {
        setIndxCurrentQuizStep(pendingStep);
        setPendingStep(null);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [pendingStep]);

  const setStep = (step: OnboardingStep) => {
    setOnboardingStep(step);
  };
  const continueQuiz = () => {
    setStepDirection("forward");
    const nextStepIndex = indxCurrentQuizStep + 1;

    const currentQuizStep = ONBORDING_FLOW.steps[indxCurrentQuizStep];
    if (
      currentQuizStep.type === "option" &&
      currentQuizStep.options[0].type === "checkable"
    ) {
      const stepQuizId = currentQuizStep.id;
      const valueObj = quizForm[stepQuizId] || {};
      const value = Object.keys(valueObj).filter((key) => valueObj[key]);
      trackOnboardingStep(stepQuizId, value);
    }
    if (nextStepIndex < ONBORDING_FLOW.steps.length) {
      setPendingStep(nextStepIndex);
    } else {
      setStep("summary");
    }
  };
  const onContinue = () => {
    switch (onboardingStep) {
      case "init":
        return setStep("quiz");
      case "quiz":
        return continueQuiz();
      case "summary":
        return setStep("praise");
      case "praise":
        return setStep("plan");
      case "plan":
        return setStep("whatGet");
      case "whatGet":
        return setStep("instruction");
      default:
        return null;
    }
  };
  const onBack = () => {
    setStepDirection("backward");
    const prevStepIndex = indxCurrentQuizStep - 1;
    if (prevStepIndex >= 0) setPendingStep(prevStepIndex);
  };
  const currentQuizStep = ONBORDING_FLOW.steps[indxCurrentQuizStep];
  const renderQuiz = () => {
    switch (currentQuizStep.type) {
      case "option":
        return (
          <OnbordingOptionsStep
            className={clsx(classes.step, {
              backward: stepDirection === "backward",
              forward: stepDirection === "forward",
            })}
            key={currentQuizStep.id}
            title={currentQuizStep.title}
            description={currentQuizStep.description}
            onClick={onChangeOption(currentQuizStep.id)}
            options={currentQuizStep.options.map((option) => ({
              title: option.label,
              subTitle: option.subLabel,
              value: option.value,
              icon: option.icon,
              type: option.type,
              checked: !!quizForm[currentQuizStep.id]?.[option.value],
              isRecommended: option.isRecommended,
            }))}
          />
        );
      case "feedback":
        return (
          <OnbordingFeedbackStep
            img={currentQuizStep.img || ""}
            title={currentQuizStep.title}
            description={currentQuizStep.description || ""}
          />
        );
      default:
        return null;
    }
  };
  const renderStep = () => {
    switch (onboardingStep) {
      case "init":
        return <OnboardingInitStep />;
      case "quiz":
        return renderQuiz();
      case "summary":
        return (
          <div key="summary" className={classes.fadeLeft}>
            <OnboardingSummaryStep />
          </div>
        );
      case "praise":
        return (
          <div key="praise" className={classes.fadeLeft}>
            <OnboardingPraiseStep />
          </div>
        );
      case "plan":
        return (
          <div key="plan" className={classes.fadeLeft}>
            <OnboardingPlanStep />
          </div>
        );
      case "whatGet":
        return (
          <div key="plan" className={classes.fadeLeft}>
            <OnboardingWhatGetStep />
          </div>
        );
      case "instruction":
        return (
          <div key="plan" className={classes.fadeLeft}>
            <OnboardingInstructionStep />
          </div>
        );
      default:
        return null;
    }
  };
  console.log("quizForm[currentQuizStep.id]", quizForm[currentQuizStep.id]);
  const isDisabledContinueBtn =
    onboardingStep === "quiz" &&
    currentQuizStep.type === "option" &&
    currentQuizStep.options[0].type === "checkable" &&
    (!quizForm[currentQuizStep.id] ||
      (quizForm[currentQuizStep.id] &&
        !Object.values(quizForm[currentQuizStep.id]).some(Boolean)));
  return (
    <Row
      className={classes.root}
      gutter={[
        0,
        onboardingStep === "quiz" && currentQuizStep.type === "option" ? 24 : 0,
      ]}
    >
      {onboardingStep !== "init" && (
        <Col span={24}>
          <Stepper
            indxCurrentStep={indxCurrentQuizStep + 1}
            stepsLength={ONBORDING_FLOW.steps.length}
            onBack={onBack}
            isProgress={
              onboardingStep === "quiz" && currentQuizStep.type === "option"
            }
          />
        </Col>
      )}
      <Col span={24}>{renderStep()}</Col>

      {(onboardingStep === "quiz" &&
        currentQuizStep.type === "option" &&
        currentQuizStep.options[0].type === "default") ||
      onboardingStep === "instruction" ? null : (
        <div className={clsx(classes.btnContinueWrap)}>
          <Button
            type="primary"
            size="large"
            onClick={onContinue}
            block
            disabled={isDisabledContinueBtn}
          >
            Continue
          </Button>
        </div>
      )}
    </Row>
  );
};
