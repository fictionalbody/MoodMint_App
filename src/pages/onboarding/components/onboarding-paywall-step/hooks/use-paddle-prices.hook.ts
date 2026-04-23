import { useEffect, useState } from "react";

import type { PaywallPlan } from "@/core/entities/funnel";
import { PaddleService, type PriceInfo } from "../../../services/paddle.service";

interface UsePaddlePricesResult {
  prices: Record<string, PriceInfo>;
  loading: boolean;
}

export const usePaddlePrices = (plans: PaywallPlan[]): UsePaddlePricesResult => {
  const [prices, setPrices] = useState<Record<string, PriceInfo>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const priceIds = plans.map((p) => p.providerPriceId).filter(Boolean);
    if (priceIds.length === 0) {
      setLoading(false);
      return;
    }
    PaddleService.fetchPrices(priceIds, import.meta.env.VITE_PADDLE_DISCOUNT_ID)
      .then((result) => {
        const map: Record<string, PriceInfo> = {};
        for (const info of result) map[info.priceId] = info;
        setPrices(map);
      })
      .catch((err) => console.error("[Paddle] Failed to fetch prices:", err))
      .finally(() => setLoading(false));
  }, [plans]);

  return { prices, loading };
};
