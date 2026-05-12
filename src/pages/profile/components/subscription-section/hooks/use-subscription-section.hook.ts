import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { APP_URLS } from "@/configs";
import { QUERY_KEYS } from "@/core/constants";
import { ACTIVE_SUBSCRIPTION_STATUSES } from "@/core/entities/subscribers";
import { getMySubscription } from "@/core/entities/subscribers/api";
import { useManageSubscriptionMutation } from "@/core/entities/subscribers/mutations";
import { usePaddlePricesQuery } from "@/core/entities/products/queries";
import { PaddleService } from "@/core/entities/products/services";
import { PAYMENT_POLL_INTERVAL_MS, PAYMENT_POLL_WINDOW_MS } from "@/core/shared/payment-verification";
import { tokenUtils } from "@/utils";
import type { SubscriberDto } from "@/generated-base-api/data-contracts";
import type { PlanItem } from "@/components/plans-list";

const PRICE_IDS = [
  import.meta.env.VITE_PADDLE_PRICE_MONTHLY,
  import.meta.env.VITE_PADDLE_PRICE_YEARLY,
].filter(Boolean) as string[];

const ACTIVE_STATUS_SET: ReadonlyArray<SubscriberDto["status"]> = ACTIVE_SUBSCRIPTION_STATUSES;

type SubscriptionSectionState =
  | { type: "loading" }
  | { type: "active"; managePending: boolean; onManage: () => void }
  | {
      type: "active-cancelling";
      cancelAt: NonNullable<SubscriberDto["cancelAt"]>;
      managePending: boolean;
      onManage: () => void;
    }
  | {
      type: "no-subscription";
      plans: PlanItem[];
      pricesLoading: boolean;
      checkoutPending: boolean;
      onSubscribe: () => Promise<void>;
    }
  | {
      type: "inactive-subscription";
      status: SubscriberDto["status"];
      managePending: boolean;
      onManage: () => void;
    }
  | { type: "awaiting-activation"; pollExpired: boolean; onRetry: () => void };

export const useSubscriptionSection = (): SubscriptionSectionState => {
  const navigate = useNavigate();

  const [awaitingActivation, setAwaitingActivation] = useState(false);
  const [pollStartTime, setPollStartTime] = useState<number | null>(null);

  const pollExpired =
    awaitingActivation &&
    pollStartTime !== null &&
    Date.now() - pollStartTime > PAYMENT_POLL_WINDOW_MS;

  const { data: subscription, isPending, isError } = useQuery({
    queryKey: [QUERY_KEYS.mySubscription],
    queryFn: getMySubscription,
    staleTime: awaitingActivation ? 0 : 5 * 60 * 1000,
    refetchOnWindowFocus: "always",
    retry: false,
    refetchInterval: (query) => {
      if (!awaitingActivation || pollExpired) return false;
      const status = query.state.data?.status;
      if (status !== undefined && ACTIVE_STATUS_SET.includes(status)) return false;
      return PAYMENT_POLL_INTERVAL_MS;
    },
  });

  useEffect(() => {
    if (!awaitingActivation || !subscription) return;
    if (ACTIVE_STATUS_SET.includes(subscription.status)) {
      navigate(APP_URLS.today);
    }
  }, [subscription, awaitingActivation, navigate]);

  const hasNoSubscription = subscription === null;
  const hasInactiveSubscription =
    subscription != null && !ACTIVE_STATUS_SET.includes(subscription.status);

  const { isPending: managePending, mutate: manageSubscriptionMutate } =
    useManageSubscriptionMutation();

  const { prices, isLoading: pricesLoading } = usePaddlePricesQuery(
    isPending || hasNoSubscription ? PRICE_IDS : [],
    import.meta.env.VITE_PADDLE_DISCOUNT_ID,
  );

  const defaultPriceId = import.meta.env.VITE_PADDLE_PRICE_YEARLY ?? PRICE_IDS[0] ?? "";
  const [selectedPriceId, setSelectedPriceId] = useState<string>(defaultPriceId);
  const [checkoutPending, setCheckoutPending] = useState(false);

  const handleRetry = () => setPollStartTime(Date.now());

  const handleSubscribe = async () => {
    if (!selectedPriceId) return;
    const user = tokenUtils.getUser();
    setCheckoutPending(true);
    try {
      await PaddleService.openCheckout({
        priceId: selectedPriceId,
        email: user?.email,
        ...(user?.sub && { customData: { userId: user.sub } }),
        discountId: import.meta.env.VITE_PADDLE_DISCOUNT_ID,
      });
      setAwaitingActivation(true);
      setPollStartTime(Date.now());
    } catch {
      // User closed checkout — stay on page
    } finally {
      setCheckoutPending(false);
    }
  };

  if (awaitingActivation) {
    return { type: "awaiting-activation", pollExpired, onRetry: handleRetry };
  }

  if (isPending) return { type: "loading" };

  if (isError) return { type: "loading" };

  if (hasNoSubscription) {
    const plans: PlanItem[] = PRICE_IDS.map((priceId) => {
      const info = prices[priceId];
      const billingInterval = info?.billingInterval ?? "";
      const label =
        billingInterval === "year"
          ? "Yearly"
          : billingInterval === "month"
            ? "Monthly"
            : billingInterval;
      return {
        id: priceId,
        label,
        price: info?.price ?? "—",
        interval: billingInterval,
        originalPrice: info?.originalPrice ?? null,
        description: billingInterval === "year" ? (info?.priceDescription ?? null) : null,
        badge: billingInterval === "year" ? "Best Value" : null,
        isSelected: selectedPriceId === priceId,
        onSelect: () => setSelectedPriceId(priceId),
      };
    });

    return {
      type: "no-subscription",
      plans,
      pricesLoading,
      checkoutPending,
      onSubscribe: handleSubscribe,
    };
  }

  if (hasInactiveSubscription) {
    return {
      type: "inactive-subscription",
      status: subscription.status,
      managePending,
      onManage: () => manageSubscriptionMutate(),
    };
  }

  if (subscription!.cancelAt !== null) {
    return {
      type: "active-cancelling",
      cancelAt: subscription!.cancelAt,
      managePending,
      onManage: () => manageSubscriptionMutate(),
    };
  }

  return {
    type: "active",
    managePending,
    onManage: () => manageSubscriptionMutate(),
  };
};
