import { useEffect, useRef } from "react";

import type { PaywallPlan } from "@/core/entities/funnel";
import { PaddleService } from "@/core/entities/products";

function lockPageScroll(): () => void {
  const scrollY = window.scrollY;
  const { style } = document.body;
  const previousStyles = {
    overflow: style.overflow,
    position: style.position,
    top: style.top,
    width: style.width,
  };

  style.overflow = "hidden";
  style.position = "fixed";
  style.top = `-${scrollY}px`;
  style.width = "100%";

  return () => {
    style.overflow = previousStyles.overflow;
    style.position = previousStyles.position;
    style.top = previousStyles.top;
    style.width = previousStyles.width;
    window.scrollTo({ top: scrollY, behavior: "auto" });
  };
}

interface UsePaywallCheckoutParams {
  selectedPlanId?: string;
  plans: PaywallPlan[];
  email?: string;
  activationId?: string | null;
  setOnBeforeContinue: (fn: (() => Promise<void>) | null) => void;
}

export const usePaywallCheckout = ({
  selectedPlanId,
  plans,
  email,
  activationId,
  setOnBeforeContinue,
}: UsePaywallCheckoutParams): void => {
  const plansRef = useRef(plans);
  plansRef.current = plans;

  useEffect(() => {
    setOnBeforeContinue(async () => {
      if (!selectedPlanId) throw new Error("No plan selected");
      if (!activationId) throw new Error("Missing onboarding activation");
      const latestPlans = plansRef.current;
      const plan = latestPlans.find((p) => p.id === selectedPlanId);
      if (!plan) throw new Error(`Plan not found: ${selectedPlanId}`);
      const priceId = plan.providerPriceId;
      if (!priceId)
        throw new Error(`Missing providerPriceId for plan: ${plan.id}`);
      const unlockPageScroll = lockPageScroll();
      try {
        const customData: Record<string, string> = {
          activationId,
        };
        if (email) customData.email = email;
        await PaddleService.openCheckout({
          priceId,
          email,
          customData,
          discountId: import.meta.env.VITE_PADDLE_DISCOUNT_ID,
        });
      } finally {
        unlockPageScroll();
      }
    });
    return () => setOnBeforeContinue(null);
  }, [selectedPlanId, email, activationId, setOnBeforeContinue]);
};
