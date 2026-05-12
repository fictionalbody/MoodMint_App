/** User-facing copy for the instruction step (English per project conventions). */
export const INSTRUCTION_STEP_COPY = {
  defaults: {
    title: "Your journey starts now",
    description: "You're all set. Your plan is active and ready to go.",
  },

  mobile: {
    ctaLabel: "Open MoodPhant",
    dividerOr: "OR",
    installCard: {
      title: "Add to your home screen",
      description:
        "Your habit is one tap away. Follow the steps below to install MoodPhant on your home screen.",
      imageAlt: "How to add MoodPhant to your home screen",
    },
    clipboard: {
      successMessage: "Copied to clipboard",
      errorMessage: "Failed to copy to clipboard",
    },
  },

  desktop: {
    ctaLabel: "Open MoodPhant",
    dividerOr: "OR",
    installCard: {
      title: "Your habit needs a home",
      description:
        "Most habits die because they are inconvenient. Add MoodPhant to your desktop and your daily check-in is always one click away. Never buried in a browser tab.",
      installButton: "Install app",
    },
    noPromptHint:
      "See the install icon in your browser's address bar? Click it to put MoodPhant on your desktop so your daily check-in is always one second away.",
  },
} as const;
