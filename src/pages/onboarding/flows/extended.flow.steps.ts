/**
 * Extended/archived onboarding steps.
 * These steps are NOT included in the active flow (default.flow.ts).
 * Preserved for future use, A/B testing, or extended onboarding variants.
 */
import type { AnyFunnelStep } from "@/core/entities/funnel";

export const EXTENDED_ONBOARDING_STEPS: AnyFunnelStep[] = [
  {
    id: "gender",
    type: "option",
    title: "What is your gender?",
    options: [
      { type: "default", label: "Male", icon: "MaleIcon", value: "male" },
      {
        type: "default",
        label: "Female",
        icon: "FemaleIcon",
        value: "female",
      },
      {
        type: "default",
        label: "Other",
        icon: "GenderOtherIcon",
        value: "other",
      },
    ],
  },
  {
    id: "age",
    type: "option",
    title: "What is your age?",
    options: [
      { type: "default", label: "18-24", value: "18-24" },
      { type: "default", label: "25-34", value: "25-34" },
      { type: "default", label: "35-44", value: "35-44" },
      { type: "default", label: "45-54", value: "45-54" },
      { type: "default", label: "55-64", value: "55-64" },
      { type: "default", label: "65+", value: "65+" },
    ],
  },
  {
    id: "tasks",
    type: "option",
    title: "Which type of tasks feel hardest for you lately?",
    description: "Work, daily chores, or social activities",
    options: [
      {
        type: "default",
        label: "Starting even small tasks",
        icon: "VideoIcon",
        value: "starting_small",
      },
      {
        type: "default",
        label: "Finishing anything",
        icon: "FinishFlagIcon",
        value: "finishing_anything",
      },
      {
        type: "default",
        label: "Making yourself rest",
        icon: "RestIcon",
        value: "making_rest",
      },
      {
        type: "default",
        label: "Doing things you used to enjoy",
        icon: "HeartIcon",
        value: "used_to_enjoy",
      },
      {
        type: "default",
        label: "I have no problems with any task",
        icon: "CheckMarkIcon",
        value: "no_problems",
      },
    ],
  },
  {
    id: "mood_shifts",
    type: "option",
    title:
      ""My mood shifts fast, and I often don't know why."",
    description: "How much does this resonate?",
    options: [
      {
        type: "default",
        label: "Strongly disagree",
        icon: "TrafficSignalIcon",
        value: "strongly_disagree",
      },
      {
        type: "default",
        label: "Disagree",
        icon: "DisableIcon",
        value: "disagree",
      },
      {
        type: "default",
        label: "Neutral",
        icon: "NeutralIcon",
        value: "neutral",
      },
      { type: "default", label: "Agree", icon: "TickIcon", value: "agree" },
      {
        type: "default",
        label: "Strongly agree",
        icon: "DoubleTickIcon",
        value: "strongly_agree",
      },
    ],
  },
  {
    id: "free_time",
    type: "option",
    title: "How does your free time feel lately?",
    options: [
      {
        type: "default",
        label: "I feel anxious about "wasting" it",
        icon: "AnxiousIcon",
        value: "anxious_wasting",
      },
      {
        type: "default",
        label: "I can't relax — mind keeps racing",
        icon: "CantRelaxIcon",
        value: "cant_relax",
      },
      {
        type: "default",
        label: "I feel frozen, no will to do anything",
        icon: "FrozenIcon",
        value: "frozen_no_will",
      },
      {
        type: "default",
        label: "I enjoy it and feel restored",
        icon: "RestoredIcon",
        value: "enjoy_restored",
      },
    ],
  },
  {
    id: "disorganized",
    type: "option",
    title: "Is your space and schedule often disorganized?",
    options: [
      {
        type: "default",
        label: "Yes, my environment reflects my mental chaos",
        icon: "ChaosIcon",
        value: "mental_chaos",
      },
      {
        type: "default",
        label: "I try to stay organized but often fail",
        icon: "OrganizedFailIcon",
        value: "organized_fail",
      },
      {
        type: "default",
        label: "I avoid structure altogether",
        icon: "AvoidStructureIcon",
        value: "avoid_structure",
      },
      {
        type: "default",
        label: "I'm very structured — but it's exhausting",
        icon: "StructuredExhaustingIcon",
        value: "structured_exhausting",
      },
      {
        type: "default",
        label: "Not really — I don't think it's a problem",
        icon: "NoProblemIcon",
        value: "not_problem",
      },
    ],
  },
  {
    id: "feel_off",
    type: "option",
    title:
      ""I don't always know what I'm feeling — I just feel off."",
    description: "How much does this resonate?",
    options: [
      {
        type: "default",
        label: "Strongly disagree",
        icon: "TrafficSignalIcon",
        value: "strongly_disagree",
      },
      {
        type: "default",
        label: "Disagree",
        icon: "DisableIcon",
        value: "disagree",
      },
      {
        type: "default",
        label: "Neutral",
        icon: "NeutralIcon",
        value: "neutral",
      },
      { type: "default", label: "Agree", icon: "TickIcon", value: "agree" },
      {
        type: "default",
        label: "Strongly agree",
        icon: "DoubleTickIcon",
        value: "strongly_agree",
      },
    ],
  },
  {
    id: "present_connected",
    type: "option",
    title: "How present and connected are you now?",
    description: "Choose all that apply",
    options: [
      {
        type: "checkable",
        label: "I feel mentally foggy",
        icon: "FrustrationIcon",
        value: "mentally_foggy",
      },
      {
        type: "checkable",
        label: "I lose time scrolling or zoning out",
        icon: "ScrollPhoneIcon",
        value: "lose_time_scrolling",
      },
      {
        type: "checkable",
        label: "I forget to eat or drink",
        icon: "NoFastFoodIcon",
        value: "forget_eat_drink",
      },
      {
        type: "checkable",
        label: "I feel flat — neither happy nor sad",
        icon: "NeutralIcon",
        value: "flat_feeling",
      },
      {
        type: "checkable",
        label: "I usually feel grounded and aware of myself",
        icon: "AwarenessIcon",
        value: "grounded_aware",
      },
    ],
  },
  {
    id: "not_lazy",
    type: "feedback",
    title: "Not lazy. Just deeply tired.",
    description:
      "You're running low — even rest doesn't help. It's not about motivation; it might be burnout.",
    img: "/onboarding/not_lazy.webp",
    contentRules: [
      {
        when: {
          achieve: ["calm_mind"],
          tiredness: ["agree", "strongly_agree"],
        },
        content: {
          title: "Your mind needs a break",
          description:
            "You're carrying more than you realize. The constant mental load is draining your energy — let's work on calming it down.",
        },
      },
      {
        when: { energy_day: ["no_energy", "drops_after_wakeup"] },
        content: {
          title: "Your energy tank is empty",
          description:
            "Waking up already drained isn't normal. Your body is asking for something deeper than sleep.",
        },
      },
    ],
    fallback: {
      title: "Not lazy. Just deeply tired.",
      description:
        "You're running low — even rest doesn't help. It's not about motivation; it might be burnout.",
    },
  },
  {
    id: "get_stuck",
    type: "feedback",
    title: "You get stuck in feelings you can't explain",
    description:
      "Overthinking, guilt, or spirals don't mean you're broken — they mean you're overwhelmed.",
    img: "/onboarding/get-stuck.webp",
    contentRules: [
      {
        when: {
          emotions_react: ["overanalyze"],
          mood_shifts: ["agree", "strongly_agree"],
        },
        content: {
          title: "Trapped in your own head",
          description:
            "When emotions come fast and you can't stop analyzing them, everything feels louder. You're not broken — just overwhelmed by too much input.",
        },
      },
      {
        when: { emotions_react: ["freeze"] },
        content: {
          title: "It's okay to feel stuck",
          description:
            "Shutting down is your mind's way of protecting you. Let's find safer ways to process what's happening inside.",
        },
      },
    ],
  },
  {
    id: "make_space",
    type: "feedback",
    title: "Let's make space for you",
    description:
      "You're not broken — just overloaded. We'll help you gently release what's too much and reconnect with yourself.",
    img: "/onboarding/make-space.webp",
  },
];
