import { Alert, Button, Col, Row, message } from "antd";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

import {
  createFunnelStore,
  extractFlowImages,
  parseUtmParams,
  preloadImages,
  renderFunnelStep,
  resolveStepContent,
  useFlowConfig,
  useFunnelNavigation,
} from "@/core/entities/funnel";
import { clearCachedFeedback } from "@/core/entities/ai";
import { QUERY_KEYS } from "@/core/constants";
import { PaddleService } from "@/core/entities/products";
import { APP_URLS, LOCAL_STORAGE_KEYS } from "@/configs";
import { generalHooks } from "@/core/shared/general";
import { Stepper } from "./components";
import { DEFAULT_ONBOARDING_FLOW } from "./flows/default.flow";
import { initOnboardingRenderers } from "./registry/onboarding-step-registry";
import { useStyles } from "./onboarding.page.styles";
import clsx from "clsx";

// ── One-time setup ──────────────────────────────────────────
const useOnboardingStore = createFunnelStore(
  LOCAL_STORAGE_KEYS.zustandOnboarding,
);

/** Static images not defined in flow config (hardcoded in screen components). */
const STATIC_IMAGES = [
  "/onboarding/steps/init.webp",
  "/onboarding/steps/what-get1.webp",
  "/onboarding/steps/what-get2.webp",
  "/onboarding/steps/what-get3.webp",
  "/onboarding/steps/what-get4.webp",
];

export const OnboardingPage: React.FC = () => {
  const classes = useStyles();
  const store = useOnboardingStore();
  const navigate = useNavigate();
  const { config } = useFlowConfig(DEFAULT_ONBOARDING_FLOW);

  // Register renderers once
  const renderersInitialized = useRef(false);
  if (!renderersInitialized.current) {
    initOnboardingRenderers();
    renderersInitialized.current = true;
  }

  // Reset if previously completed
  useEffect(() => {
    if (store.isCompleted) store.reset();
  }, []);

  // Parse UTM params and initialize funnel timing on mount
  useEffect(() => {
    const utm = parseUtmParams(window.location.search);
    if (Object.keys(utm).length > 0) store.setUtm(utm);
    if (!store.funnelStartedAt)
      store.setFunnelStartedAt(new Date().toISOString());
  }, []);

  // Preload all images on mount
  useEffect(() => {
    preloadImages([...STATIC_IMAGES, ...extractFlowImages(config)]);
  }, [config]);

  // Preload Paddle SDK
  useEffect(() => {
    PaddleService.initialize();
  }, []);

  const queryClient = useQueryClient();

  const handleComplete = useCallback(() => {
    const submission = store.getSubmissionObject(config);
    if (import.meta.env.DEV) {
      console.log("[Funnel] Submission:", submission);
    }

    const email = Object.values(store.inputData).find((v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    );

    store.complete();
    clearCachedFeedback();
    queryClient.removeQueries({ queryKey: [QUERY_KEYS.aiOnboardingFeedback] });
    queryClient.removeQueries({ queryKey: [QUERY_KEYS.paddlePrices] });
    navigate(
      email
        ? `${APP_URLS.signup}?email=${encodeURIComponent(email)}`
        : APP_URLS.signup,
    );
  }, [store, config, navigate, queryClient]);

  const {
    currentIndex,
    currentStep,
    stepDirection,
    formData,
    inputData,
    canGoBack,
    showStepper,
    isProgressStep,
    showContinueButton,
    progress,
    onChangeOption,
    onChangeInput,
    onContinue,
    onBack,
  } = useFunnelNavigation({ config, store, onComplete: handleComplete });

  const onSelectPlan = useCallback(
    (planId: string) => {
      store.updateInputData("paywall", planId);
    },
    [store],
  );

  // Pre-select default plan when paywall step becomes active
  useEffect(() => {
    if (currentStep.type !== "paywall") return;
    const defaultId =
      currentStep.defaultSelectedPlanId ?? currentStep.plans[0]?.id;
    if (defaultId) store.updateInputData("paywall", defaultId);
  }, [currentStep.id]);

  // onBeforeContinue interceptor — set by the active step (e.g. paywall)
  const onBeforeContinueRef = useRef<(() => Promise<void>) | null>(null);

  const setOnBeforeContinue = useCallback(
    (fn: (() => Promise<void>) | null) => {
      onBeforeContinueRef.current = fn;
    },
    [],
  );

  // Reset interceptor whenever the step changes
  useEffect(() => {
    onBeforeContinueRef.current = null;
  }, [currentStep.id]);

  const [continuePending, setContinuePending] = useState(false);

  const { isInAppBrowser } = generalHooks.useInAppBrowser();

  const lastContinueIndex = config.steps.length - 1;

  const isLastContinueStep = currentIndex === lastContinueIndex;

  const handleContinueClick = useCallback(async () => {
    if (isLastContinueStep && isInAppBrowser) {
      try {
        await navigator.clipboard.writeText(window.location.origin);
        message.success("Copied to clipboard");
      } catch {
        message.error("Failed to copy to clipboard");
      }
      return;
    }

    if (onBeforeContinueRef.current) {
      setContinuePending(true);
      try {
        await onBeforeContinueRef.current();
      } catch (err) {
        console.error("[Funnel] onBeforeContinue rejected:", err);
        setContinuePending(false);
        return;
      }
      setContinuePending(false);
    }

    onContinue();
  }, [isLastContinueStep, isInAppBrowser, onContinue]);

  generalHooks.useScrollToTop(currentIndex);

  const animClass = useMemo(
    () =>
      clsx(classes.step, {
        backward: stepDirection === "backward",
        forward: stepDirection === "forward",
      }),
    [classes.step, stepDirection],
  );

  const resolvedContent = resolveStepContent(currentStep, formData);

  const renderedStep = renderFunnelStep(currentStep, {
    formData,
    inputData,
    steps: config.steps,
    stepDirection,
    animClass,
    resolvedContent,
    onChangeOption,
    onChangeInput,
    onSelectPlan,
    setOnBeforeContinue,
    onContinue: handleContinueClick,
    onComplete: handleComplete,
  });

  return (
    <Row className={classes.root} gutter={[0, isProgressStep ? 24 : 0]}>
      {showStepper && (
        <Col span={24}>
          <Stepper
            progress={progress}
            isProgress={isProgressStep}
            canGoBack={canGoBack}
            onBack={onBack}
          />
        </Col>
      )}

      <Col span={24}>{renderedStep}</Col>

      {showContinueButton && !currentStep.hideContinueButton && (
        <div className={classes.btnContinueWrap}>
          {isLastContinueStep && isInAppBrowser && (
            <Alert
              message="For the best experience, please copy this link and open it in your default browser (like Chrome or Safari)."
              className={classes.alertInAppBrowser}
            />
          )}
          <Button
            type="primary"
            size="large"
            onClick={handleContinueClick}
            loading={continuePending}
            block
          >
            {isLastContinueStep && isInAppBrowser ? "Copy link" : "Continue"}
          </Button>
        </div>
      )}
    </Row>
  );
};
