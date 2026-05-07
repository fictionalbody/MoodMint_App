import { LOCAL_STORAGE_KEYS } from "@/configs";
import { createFunnelStore } from "@/core/entities/funnel";

import { ONBOARDING_EMAIL_STEP_ID } from "./constants/onboarding-funnel.constants";

export const useOnboardingFunnelStore = createFunnelStore(
  LOCAL_STORAGE_KEYS.zustandOnboarding,
  { activationLockedEmailStepId: ONBOARDING_EMAIL_STEP_ID },
);
