export const QUERY_KEYS = {
  login: "login",
  register: "register",
  emailConfirm: "emailConfirm",
  moods: "moods",
  moodMutation: "moodMutation",
  moodUpdMutation: "moodUpdMutation",
  thought: "thought",
  thoughts: "thoughts",
  thoughtMutation: "thoughtMutation",
  thoughtUpdMutation: "thoughtUpdMutation",
  logout: "logout",
  changePassword: "changePassword",
  resetPassword: "resetPassword",
  otpMutation: "otpMutation",
  emotionsDict: "emotionsDict",
  emotionsMutation: "emotionsMutation",
  updEmotionsMutation: "updEmotionsMutation",
  emotions: "emotions",
  emotionsStatsFrequent: "emotionsStatsFrequent",
  feelingsDict: "feelingsDict",
  feelingsMutation: "feelingsMutation",
  updFeelingsMutation: "updFeelingsMutation",
  feelings: "feelings",
  feelingsBestWorst: "feelingsBestWorst",
  userEntries: "userEntries",
  aiOnboardingFeedback: "aiOnboardingFeedback",
  paddlePrices: "paddlePrices",
  onboardingActivation: "onboardingActivation",
} as const;

/** Hierarchical key for onboarding activation polling — include id (TanStack Query key factories). */
export const onboardingActivationStatusQueryKey = (activationId: string) =>
  [QUERY_KEYS.onboardingActivation, activationId] as const;
