# Subscriptions (Paddle Billing v2) — Frontend

Paddle.js integration for the onboarding funnel paywall. Prices fetched dynamically from Paddle, checkout opens as overlay.

## Architecture

```
Funnel Flow
───────────
Quiz steps (27 steps)
  ↓
Post-quiz screens (summary, praise, plan)
  ↓
Email input step          ← collects email for payment + account linking
  ↓
Paywall step              ← fetches prices from Paddle, user selects plan
  ↓
Paddle.Checkout.open()    ← overlay, passes customData: { email }
  ↓
checkout.completed        ← funnel advances automatically
  ↓
whatGet screen             ← features showcase
  ↓
Navigate to /signup?email= ← standard login/signup, links existing user
```

## Files

```
src/pages/onboarding/
├── services/
│   └── paddle.service.ts                 # Paddle SDK wrapper (init, prices, checkout)
├── flows/
│   └── default.flow.ts                   # Flow config with paywall step + price IDs
├── components/
│   └── onboarding-paywall-step/
│       ├── onboarding-paywall-step.comp.tsx       # Paywall UI (fetches prices on mount)
│       └── onboarding-paywall-step.comp.styles.ts # Styles
├── registry/
│   └── onboarding-step-registry.tsx       # Wires onCheckout to paywall
└── onboarding.page.tsx                    # Paddle init + onCheckout handler

src/core/entities/funnel/
├── types/funnel.types.ts                  # PaywallPlan type (providerPriceId required)
└── utils/step-registry.tsx                # StepRenderCtx (includes onCheckout)
```

## Paddle Service (`paddle.service.ts`)

Singleton wrapper around `@paddle/paddle-js`.

### API

| Method | Returns | Description |
|--------|---------|-------------|
| `initialize()` | `Promise<void>` | Preloads Paddle SDK (called on funnel mount) |
| `fetchPrices(priceIds)` | `Promise<PriceInfo[]>` | Fetches formatted prices via `PricePreview` |
| `openCheckout(params)` | `Promise<PaddleEventData>` | Opens overlay checkout, resolves on `checkout.completed` |

### `PriceInfo` type

```ts
interface PriceInfo {
  priceId: string;
  productName: string;       // from Paddle product
  price: string;             // formatted, e.g. "$4.99"
  billingInterval: string;   // "month", "year", "one-time"
  trialDays: number | null;  // from trial period config
}
```

### `openCheckout` params

```ts
interface OpenCheckoutParams {
  priceId: string;                      // Paddle price ID
  email: string;                        // pre-fills checkout email
  customData?: Record<string, string>;  // passed to webhook (default: { email })
}
```

### Initialization

SDK is lazy-loaded on first call. `initialize()` is called in `useEffect` on funnel mount to preload without blocking.

Event callback listens for `CHECKOUT_COMPLETED` — resolves the `openCheckout` promise.

## Paywall Step

### Flow Config (`default.flow.ts`)

```ts
{
  id: "paywall",
  type: "paywall",
  hideContinueButton: true,
  title: "Choose your plan",
  description: "Start your free trial. Cancel anytime.",
  plans: [
    {
      id: "monthly",
      interval: "monthly",
      providerPriceId: import.meta.env.VITE_PADDLE_PRICE_MONTHLY,
    },
    {
      id: "yearly",
      interval: "yearly",
      providerPriceId: import.meta.env.VITE_PADDLE_PRICE_YEARLY,
      isPopular: true,
    },
  ],
}
```

**No hardcoded prices** — `name`, `price`, and `trialDays` are fetched from Paddle via `PricePreview` and displayed dynamically. Fallback values from the plan config are used if set.

### Component (`onboarding-paywall-step.comp.tsx`)

1. On mount: calls `PaddleService.fetchPrices()` with all `providerPriceId`s
2. Shows `<Spin>` while loading prices
3. Renders plan cards with Paddle-fetched prices
4. Card click → `onSelectPlan(plan.id)` → stores in funnel inputData
5. Continue button → `onCheckout()` → opens Paddle overlay

### PaywallPlan type

```ts
interface PaywallPlan {
  id: string;
  name?: string;              // fetched from Paddle if not set
  interval: "monthly" | "yearly";
  price?: string;             // fetched from Paddle if not set
  priceNote?: string;         // e.g. "Billed as $39.99/year"
  trialDays?: number;         // fetched from Paddle if not set
  providerPriceId: string;    // required — Paddle price ID
  isPopular?: boolean;
}
```

## Checkout Flow (`onboarding.page.tsx`)

### `onCheckout` callback

1. Gets selected plan ID from `inputData["paywall"]`
2. Finds matching plan config to get `providerPriceId`
3. Gets email from `inputData["email"]`
4. Calls `PaddleService.openCheckout({ priceId, email, customData: { email } })`
5. On success → calls `onContinue()` to advance funnel
6. On error → logs to console, user can retry

### Data flow

```
StepRenderCtx.onCheckout
  → onboarding.page.tsx: onCheckout()
    → PaddleService.openCheckout()
      → Paddle overlay
        → checkout.completed event
          → Promise resolves
            → onContinue() advances funnel
```

## Environment Variables

```env
# .env (frontend)
VITE_PADDLE_CLIENT_TOKEN=test_...        # Paddle client-side token
VITE_PADDLE_ENVIRONMENT=sandbox          # sandbox | production
VITE_PADDLE_PRICE_MONTHLY=pri_01...      # Monthly price ID
VITE_PADDLE_PRICE_YEARLY=pri_01...       # Yearly price ID
```

Types declared in `src/vite-env.d.ts`:

```ts
interface ImportMetaEnv {
  readonly VITE_PADDLE_CLIENT_TOKEN: string;
  readonly VITE_PADDLE_ENVIRONMENT: "sandbox" | "production";
  readonly VITE_PADDLE_PRICE_MONTHLY: string;
  readonly VITE_PADDLE_PRICE_YEARLY: string;
}
```

## Adding Plans for Different Funnels

Price IDs are in the flow config, not in env vars (by design — different funnels can have different prices):

```ts
// flows/promo.flow.ts
{
  id: "paywall",
  type: "paywall",
  plans: [
    { id: "promo-yearly", interval: "yearly", providerPriceId: "pri_PROMO_ID" },
  ],
}
```

To add a new price:
1. Create price in Paddle Dashboard (Products → Prices)
2. Add `providerPriceId` to the flow config
3. Paddle PricePreview auto-fills name, price, trial info

## Backend Integration

After checkout completes:
1. Paddle sends `subscription.created` webhook to backend
2. Backend creates user (by email from `customData`) with role `user_premium`
3. Backend creates `Subscriber` entity
4. When user registers/logs in at end of funnel, `AuthService` links to existing user by email

See backend docs: `mood-phant-api/docs/SUBSCRIPTIONS.md`
