import { useEffect } from "react";

import type { PaywallPlan } from "@/core/entities/funnel";
import { PaddleService } from "../../../services/paddle.service";

interface UsePaywallCheckoutParams {
  selectedPlanId?: string;
  plans: PaywallPlan[];
  email?: string;
  setOnBeforeContinue: (fn: (() => Promise<void>) | null) => void;
}

export const usePaywallCheckout = ({
  selectedPlanId,
  plans,
  email,
  setOnBeforeContinue,
}: UsePaywallCheckoutParams): void => {
  useEffect(() => {
    setOnBeforeContinue(async () => {
      if (!selectedPlanId) throw new Error("No plan selected");
      const plan = plans.find((p) => p.id === selectedPlanId);
      if (!plan) throw new Error(`Plan not found: ${selectedPlanId}`);
      const priceId = plan.providerPriceId;
      if (!priceId) throw new Error(`Missing providerPriceId for plan: ${plan.id}`);
      if (!email) throw new Error("Email is required for checkout");
      await PaddleService.openCheckout({
        priceId,
        email,
        customData: { email },
        discountId: import.meta.env.VITE_PADDLE_DISCOUNT_ID,
      });
    });
    return () => setOnBeforeContinue(null);
  }, [selectedPlanId, plans, email, setOnBeforeContinue]);
};
