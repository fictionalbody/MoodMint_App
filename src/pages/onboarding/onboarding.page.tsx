import { Alert, Button, Col, Row, message } from "antd";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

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
import { APP_URLS, LOCAL_STORAGE_KEYS } from "@/configs";
import { generalHooks } from "@/core/shared/general";
import { Stepper } from "./components";
import { DEFAULT_ONBOARDING_FLOW } from "./flows/default.flow";
import { initOnboardingRenderers } from "./registry/onboarding-step-registry";
import { PaddleService } from "./services/paddle.service";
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
    complete,
  } = useFunnelNavigation({ config, store });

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

  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const onCheckout = useCallback(async () => {
    const selectedPlanId = store.inputData["paywall"];
    if (!selectedPlanId || checkoutLoading) return;

    const paywallStep = config.steps.find((s) => s.type === "paywall");
    if (!paywallStep || paywallStep.type !== "paywall") return;

    const plan = paywallStep.plans.find((p) => p.id === selectedPlanId);
    if (!plan?.providerPriceId) return;

    const email =
      store.inputData["email"] ??
      Object.values(store.inputData).find((v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
      );
    if (!email) return;

    setCheckoutLoading(true);
    try {
      await PaddleService.openCheckout({
        priceId: plan.providerPriceId,
        email,
        customData: { email },
        discountId: import.meta.env.VITE_PADDLE_DISCOUNT_ID,
      });
      // Checkout completed — advance funnel
      onContinue();
    } catch (err) {
      console.error("[Paddle] Checkout error:", err);
    } finally {
      setCheckoutLoading(false);
    }
  }, [store.inputData, config.steps, checkoutLoading, onContinue]);

  const handleComplete = useCallback(() => {
    const submission = store.getSubmissionObject(config);
    if (import.meta.env.DEV) {
      console.log("[Funnel] Submission:", submission);
    }

    const email = Object.values(store.inputData).find((v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    );

    complete();
    clearCachedFeedback();
    navigate(
      email
        ? `${APP_URLS.signup}?email=${encodeURIComponent(email)}`
        : APP_URLS.signup,
    );
  }, [store, config, complete, navigate]);

  const { isInAppBrowser } = generalHooks.useInAppBrowser();

  const lastContinueIndex = useMemo(() => {
    for (let i = config.steps.length - 1; i >= 0; i--) {
      if (!config.steps[i].hideContinueButton) return i;
    }
    return -1;
  }, [config.steps]);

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
    onCheckout,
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

      {showContinueButton && (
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
            block
          >
            {isLastContinueStep && isInAppBrowser ? "Copy link" : "Continue"}
          </Button>
        </div>
      )}
    </Row>
  );
};
