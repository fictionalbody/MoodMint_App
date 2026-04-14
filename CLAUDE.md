# MoodMint App

Mood tracking PWA — onboarding funnel, daily check-ins, journaling, analytics.

## Stack

- **Framework:** React 18 + Vite + TypeScript
- **UI:** Ant Design + React-JSS theming
- **Routing:** React Router v7
- **State:** Zustand (persisted), React Query
- **API:** Axios with JWT interceptor + refresh
- **Analytics:** Amplitude + GA4
- **PWA:** Workbox, Service Worker, push notifications
- **Payments:** Paddle.js (checkout overlay, PricePreview)

## Commands

```bash
pnpm dev          # Dev server (with --host for LAN access)
pnpm build        # Build client + SSR server
pnpm preview      # Production preview (node server)
pnpm gen          # Generate API types from backend Swagger
```

## Documentation

- [Funnel Engine](docs/FUNNEL.md) — config-driven funnel framework, step types, analytics, personalization
- [Subscriptions & Paddle](docs/SUBSCRIPTIONS.md) — Paddle.js integration, paywall step, checkout flow, price fetching

## Project Structure

```
src/
├── core/
│   ├── entities/          # Feature entities (mood, emotions, feelings, thoughts, assessments, funnel)
│   │   └── funnel/        # Generic funnel engine (types, store, hooks, analytics)
│   ├── api/               # Axios instance + interceptors
│   └── shared/            # Shared hooks, utils
├── pages/
│   ├── onboarding/        # Onboarding funnel
│   │   ├── flows/         # Flow configs (step definitions + price IDs)
│   │   ├── components/    # Step UI components (paywall, quiz, feedback, etc.)
│   │   ├── registry/      # Step renderer registration
│   │   └── services/      # Paddle service
│   ├── today/             # Daily check-in
│   ├── signup/            # Registration
│   └── ...
├── components/            # Shared UI components
├── configs/               # URLs, theme, date formats
├── generated-base-api/    # OpenAPI-generated types
└── providers/             # Router, Query providers
```

## Entity Pattern

Each entity in `src/core/entities/` follows:

```
entity-name/
├── api/          # API calls (axios)
├── mutations/    # React Query mutations
├── queries/      # React Query queries
├── hooks/        # Custom hooks
├── types/        # TypeScript types
└── components/   # Entity-specific components (optional)
```

## Onboarding Rules

- **NEVER disable buttons in the onboarding funnel** — disabled buttons block users and kill conversion. Use loading states or skip validation instead.
- **Paywall step must always pre-select the yearly plan** — set `defaultSelectedPlanId: "yearly"` (or equivalent) in the paywall step config.

## API Code Generation

API client and types are generated from backend Swagger via `pnpm gen` (requires backend running at `localhost:3000`):

```bash
pnpm gen  # regenerates src/generated-base-api/Api.ts + data-contracts.ts
```

**When to run:** after any new or changed backend endpoint.

**After running `pnpm gen`:**
- Use `baseAPI.<generatedMethod>()` instead of `baseAPI.instance.post/get/...`
- Import types from `@/generated-base-api/data-contracts` instead of defining manually
- If a temporary manual type/call exists (bridge until gen runs), replace it and remove the manual version

**Rule:** Never duplicate types that already exist in `data-contracts.ts`.

## Tool Usage

NEVER use Bash for file reading, editing, or searching. Use the dedicated tools instead:

- Read files: Use Read (not cat, head, tail)
- Edit files: Use Edit (not sed, awk)
- Create files: Use Write (not echo or heredocs)
- Search file contents: Use Grep (not grep, rg)
- Find files: Use Glob (not find, ls)

Reserve Bash exclusively for commands that genuinely need shell execution (git, pnpm, etc.).

## Verification Before Completion

Before marking any task as done:
1. Run `pnpm tsc --noEmit` — must return 0 errors (not just "no new errors")
2. Fix ALL TypeScript errors found, even pre-existing ones in touched files
3. Never skip type errors as "pre-existing and unrelated"

## Conventions

- All code, comments, and documentation in English
- Path aliases: `@/` → `src/`
- Env vars prefixed with `VITE_`, typed in `src/vite-env.d.ts`
- Styles via React-JSS `createUseStyles` with Ant Design theme tokens
