export interface AiOnboardingFeedbackRequest {
  answers: Record<string, string | string[]>;
}

export interface AiOnboardingFeedbackResponse {
  title: string;
  description: string;
}
