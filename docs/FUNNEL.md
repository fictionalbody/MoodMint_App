# Funnel Engine

Generic, config-driven funnel framework for building multi-step user flows with analytics, content personalization, and state persistence.

## Architecture

```
src/core/entities/funnel/     ← Generic engine (reusable across funnels)
src/pages/onboarding/         ← Concrete funnel implementation
```

### Engine (`src/core/entities/funnel/`)

| Module | Purpose |
|--------|---------|
| `types/funnel.types.ts` | All generic types (steps, analytics, UTM, submission) |
| `stores/funnel.store.ts` | Zustand store factory with persistence |
| `hooks/use-funnel-navigation.hook.ts` | Navigation, auto-advance, step tracking |
| `hooks/use-funnel-analytics.hook.ts` | Analytics lifecycle (view, abandon, timing) |
| `services/analytics.service.ts` | Amplitude event tracking wrapper |
| `services/utm.service.ts` | UTM parameter parsing |
| `services/content-resolver.ts` | Rule-based content personalization |
| `providers/use-flow-config.hook.ts` | Config provider (static now, CMS later) |
| `utils/step-registry.tsx` | Step renderer registration framework |
| `utils/image-preload.ts` | Image preloading from flow config |

### Concrete Funnel (`src/pages/onboarding/`)

| Module | Purpose |
|--------|---------|
| `flows/default.flow.ts` | Step config with contentRules and analytics |
| `registry/onboarding-step-registry.tsx` | Registers renderers for all step types |
| `components/` | UI components per step type |
| `services/paddle.service.ts` | Paddle.js integration (see [SUBSCRIPTIONS.md](SUBSCRIPTIONS.md)) |

## Step Types

| Type | Description | Auto-advance |
|------|-------------|-------------|
| `screen` | Static screen (init, summary, etc.) | No |
| `option` | Single or multi-select quiz | Yes (single-select) |
| `feedback` | Personalized feedback card | No |
| `input` | Text/email/name input field | No |
| `paywall` | Plan selection + checkout trigger | No |
| `social-proof` | Reviews and ratings display | No |

## Creating a New Funnel

### 1. Define flow config

```ts
// src/pages/my-funnel/flows/my.flow.ts
import type { FunnelFlowConfig } from "@/core/entities/funnel";

export const MY_FLOW: FunnelFlowConfig = {
  name: "my-funnel",
  steps: [
    { id: "welcome", type: "screen" },
    {
      id: "question1",
      type: "option",
      title: "What brings you here?",
      options: [
        { type: "default", label: "Curiosity", value: "curiosity" },
        { type: "default", label: "Recommendation", value: "recommendation" },
      ],
    },
    // ... more steps
  ],
};
```

### 2. Register renderers

```ts
// src/pages/my-funnel/registry/my-step-registry.tsx
import { registerStepRenderer } from "@/core/entities/funnel";

export function initMyRenderers(): void {
  registerStepRenderer("screen", (step, ctx) => {
    // Return your screen component
  });
  registerStepRenderer("option", (step, ctx) => {
    // Return your option component
  });
}
```

### 3. Create the page

```ts
import { createFunnelStore, useFlowConfig, useFunnelNavigation, renderFunnelStep } from "@/core/entities/funnel";

const useMyStore = createFunnelStore("my-funnel-storage-key");

export const MyFunnelPage = () => {
  const store = useMyStore();
  const { config } = useFlowConfig(MY_FLOW);
  const { currentStep, formData, ... } = useFunnelNavigation({ config, store });
  return renderFunnelStep(currentStep, { formData, ... });
};
```

For paid onboarding flows that persist an activation id, pass **`CreateFunnelStoreOptions`** so editing the email step clears stale checkout state:

```ts
createFunnelStore("my-funnel-storage-key", {
  activationLockedEmailStepId: "email", // must match your flow config step id
});
```

Funnels without activation locking should omit the second argument.

## Content Personalization

Add `contentRules` to any step to show different content based on previous answers:

```ts
{
  id: "feedback1",
  type: "feedback",
  title: "Default title",
  description: "Default description",
  contentRules: [
    {
      when: { goal: ["sleep"], mood: ["bad", "terrible"] },
      content: {
        title: "Personalized title",
        description: "Content for users who selected sleep + bad/terrible mood",
      },
    },
  ],
  fallback: {
    title: "Fallback title",
    description: "Shown when no rules match",
  },
}
```

**Rule logic**: AND between step keys, OR between values within each key.

## Analytics

### Automatic events (all funnels)

| Event | When | Data |
|-------|------|------|
| `funnel_step_viewed` | Step renders | step_id, step_type, step_index, flow_name, UTM |
| `funnel_step_completed` | Option selected / continue | + selected_values, time_spent_ms |
| `funnel_abandoned` | Page close / unmount | + time_spent_ms |
| `funnel_completed` | Last step passed | + total_time_ms, total_steps |

### Per-step custom events

```ts
{
  id: "paywall",
  type: "paywall",
  analytics: {
    viewEvent: "saw_paywall",
    completeEvent: "plan_selected",
    customProps: { position: "end" },
  },
}
```

Custom events fire **in addition to** global events, with the same base payload.

### UTM tracking

UTM params are parsed from the URL on mount and attached to every analytics event:

```
/onboarding?utm_source=google&utm_medium=cpc&utm_campaign=spring
```

## Store

The store is **generic** — no hardcoded fields like `email` or `selectedPlan`. All data lives in:

- `formData: Record<string, Record<string, boolean>>` — option selections
- `inputData: Record<string, string>` — text inputs (email, name, etc.)

The `getSubmissionObject(config)` method flattens this into a structured submission object.

### Persistence

Store is persisted to localStorage via Zustand `persist` middleware. Users can resume where they left off after page refresh.

## Adding a New Step Type

1. Add type definition to `funnel.types.ts`
2. Add to `AnyFunnelStep` union type
3. Create UI component in your funnel's `components/`
4. Register renderer in your funnel's registry
5. Add steps to your flow config

## A/B Testing (future)

The `flowName` field enables A/B testing:

```ts
// Different configs for different variants
const FLOW_A: FunnelFlowConfig = { name: "onboarding-a", steps: [...] };
const FLOW_B: FunnelFlowConfig = { name: "onboarding-b", steps: [...] };

// useFlowConfig can be extended to fetch from CMS or experiment service
const { config } = useFlowConfig(selectedFlow);
```

All analytics events include `flow_name`, enabling per-variant analysis.
