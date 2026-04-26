import {
  initializePaddle,
  type Paddle,
  type PaddleEventData,
  type PricePreviewResponse,
  CheckoutEventNames,
} from "@paddle/paddle-js";

import { APP_URLS } from "@/configs";

let paddleInstance: Paddle | null = null;
let initPromise: Promise<Paddle | null> | null = null;

type CheckoutCompleteHandler = (data: PaddleEventData) => void;
let onCheckoutComplete: CheckoutCompleteHandler | null = null;

type CheckoutRejectHandler = (reason: Error) => void;
let onCheckoutReject: CheckoutRejectHandler | null = null;

function getPaddle(): Promise<Paddle | null> {
  if (paddleInstance) return Promise.resolve(paddleInstance);
  if (initPromise) return initPromise;

  initPromise = initializePaddle({
    token: import.meta.env.VITE_PADDLE_CLIENT_TOKEN,
    environment: import.meta.env.VITE_PADDLE_ENVIRONMENT ?? "sandbox",
    eventCallback: (event: PaddleEventData) => {
      if (event.name === CheckoutEventNames.CHECKOUT_COMPLETED) {
        onCheckoutComplete?.(event);
      }
      if (event.name === CheckoutEventNames.CHECKOUT_CLOSED) {
        onCheckoutReject?.(new Error("Checkout closed by user"));
        onCheckoutReject = null;
        onCheckoutComplete = null;
      }
    },
  }).then((instance) => {
    paddleInstance = instance ?? null;
    return paddleInstance;
  });

  return initPromise;
}

export interface PriceInfo {
  priceId: string;
  priceName: string | null;
  priceDescription: string | null;
  price: string;
  originalPrice: string | null;
  discount: string | null;
  billingInterval: string;
  trialDays: number | null;
}

interface OpenCheckoutParams {
  priceId: string;
  email?: string;
  customData?: Record<string, string>;
  discountId?: string;
}

export const PaddleService = {
  async initialize(): Promise<void> {
    await getPaddle();
  },

  async fetchPrices(priceIds: string[], discountId?: string): Promise<PriceInfo[]> {
    const paddle = await getPaddle();
    if (!paddle) throw new Error("Paddle failed to initialize");

    const preview: PricePreviewResponse = await paddle.PricePreview({
      items: priceIds.map((priceId) => ({ priceId, quantity: 1 })),
      ...(discountId && { discountId }),
    });

    return preview.data.details.lineItems.map((item) => {
      const total = item.formattedTotals.total;
      const hasDiscount = item.discounts.length > 0;
      const formattedUnitPrice = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: item.price.unitPrice.currencyCode,
      }).format(Number(item.price.unitPrice.amount) / 100);
      return {
        priceId: item.price.id,
        priceName: item.price.name ?? null,
        priceDescription: item.price.description ?? null,
        price: total,
        originalPrice: hasDiscount ? formattedUnitPrice : null,
        discount: (() => {
          const d = item.discounts?.[0]?.discount;
          if (!d) return null;
          if (d.type === "percentage") return `${d.amount}%`;
          return hasDiscount ? item.formattedTotals.discount : null;
        })(),
        billingInterval: item.price.billingCycle
          ? `${item.price.billingCycle.interval}`
          : "one-time",
        trialDays: item.price.trialPeriod
          ? item.price.trialPeriod.frequency
          : null,
      };
    });
  },

  openCheckout(params: OpenCheckoutParams): Promise<PaddleEventData> {
    return new Promise(async (resolve, reject) => {
      const paddle = await getPaddle();
      if (!paddle) {
        reject(new Error("Paddle failed to initialize"));
        return;
      }

      onCheckoutComplete = (event) => {
        onCheckoutComplete = null;
        onCheckoutReject = null;
        resolve(event);
      };

      onCheckoutReject = (err) => {
        onCheckoutReject = null;
        reject(err);
      };

      paddle.Checkout.open({
        items: [{ priceId: params.priceId, quantity: 1 }],
        ...(params.email && { customer: { email: params.email } }),
        ...(params.customData && { customData: params.customData }),
        ...(params.discountId && { discountId: params.discountId }),
        settings: {
          displayMode: "overlay",
          theme: "light",
          successUrl: `${window.location.origin}${APP_URLS.login}`,
        },
      });
    });
  },
};
