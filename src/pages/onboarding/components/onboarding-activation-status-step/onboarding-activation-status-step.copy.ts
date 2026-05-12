/** User-facing copy for the activation-status step (English per project conventions). */
export const ACTIVATION_STATUS_STEP_COPY = {
  defaultActivationTitle: "Setting up your plan",

  emailNotice: {
    title: "Please notice",
    description: "Access to your plan will be linked to this address",
  },

  error: {
    defaultMessage:
      "Something went wrong. If you've already paid, sign in or try a different email.",
    claimedMessage: "This account is already activated. Sign in to continue.",
    supersededMessage: "This checkout link is no longer valid.",
    signInCta: "Sign in",
    changeEmailCta: "Use a different email",
  },

  timeout: {
    message:
      "This is taking longer than usual. Tap 'Check again' or sign in once your payment clears.",
    checkAgainCta: "Check again",
    signInLink: "Sign in",
  },

  paid: {
    alertMessage: "Payment confirmed",
    alertDescription: "Tap Continue to begin understanding your mood.",
    emailPrefix: "A confirmation was also sent to",
  },

  awaitingPayment: {
    emailPrefix: "We'll send a confirmation to",
    emailSuffix: "once your payment is verified.",
    loadingHint: "Confirming your payment. This usually takes just a moment.",
  },

  continueGate: {
    waitWarning: "Please wait for payment confirmation.",
  },
} as const;
