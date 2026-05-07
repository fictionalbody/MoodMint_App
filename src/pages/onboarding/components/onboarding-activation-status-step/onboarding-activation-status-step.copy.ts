/** User-facing copy for the activation-status step (English per project conventions). */
export const ACTIVATION_STATUS_STEP_COPY = {
  defaultActivationTitle: "Activation",
  error: {
    defaultMessage:
      "Something went wrong. If you've already paid, sign in or use a different email.",
    claimedMessage: "This account is already activated.",
    supersededMessage: "This checkout link is no longer valid.",
    signInCta: "Sign in",
    changeEmailCta: "Use a different email",
  },
  timeout: {
    message:
      "This is taking longer than expected. Try again or sign in later.",
    checkAgainCta: "Check again",
    signInLink: "Sign in",
  },
  paid: {
    alertMessage: "Payment confirmed",
    alertDescription: "Tap Continue below to sign in and finish onboarding.",
    emailPrefix: "We also sent instructions to",
  },
  awaitingPayment: {
    emailPrefix: "We sent instructions to",
    emailSuffix:
      "after your subscription activates. Hang tight—we are confirming payment…",
  },
  continueGate: {
    waitWarning: "Please wait for payment confirmation.",
  },
} as const;
