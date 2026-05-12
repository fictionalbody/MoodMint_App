import type { FunnelScreenStep } from "@/core/entities/funnel";

/** Props for the onboarding instruction step — thin, matches step registry contract. */
export interface OnboardingInstructionStepProps {
  title?: FunnelScreenStep["title"];
  description?: FunnelScreenStep["description"];
  onComplete?: () => void;
}

/** Discriminated union for view routing — exhaustive switch ensures type safety. */
export type InstructionStepView =
  | { kind: "mobile"; onComplete: (() => void) | undefined; onCopy: () => void }
  | {
      kind: "desktop_with_prompt";
      onComplete: (() => void) | undefined;
      onInstall: () => void;
    }
  | { kind: "desktop_no_prompt"; onComplete: (() => void) | undefined };

export interface InstructionStepHeader {
  title: string;
  subtitle: string;
}
