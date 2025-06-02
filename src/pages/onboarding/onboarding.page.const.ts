export type CustomIconName = string; // "ImprintLogoIcon"
export type OnboardingOptionType = "default" | "checkable";

export interface OnboardingOption {
  type: OnboardingOptionType;
  label: string;
  subLabel?: string;
  icon?: CustomIconName;
  value: string;
  isRecommended?: boolean;
}

export type OnboardingStepType = "option" | "feedback";

export interface OnboardingStepBase {
  type: OnboardingStepType;
  title: string;
  description?: string;
  id: string;
}

export interface OnboardingOptionStep extends OnboardingStepBase {
  type: "option";
  options: OnboardingOption[];
}

export interface OnboardingFeedbackStep extends OnboardingStepBase {
  type: "feedback";
  img?: string;
}

export type OnboardingStep = OnboardingOptionStep | OnboardingFeedbackStep;

export interface OnboardingFlowConfig {
  name: string;
  steps: OnboardingStep[];
}

export const ONBORDING_FLOW: OnboardingFlowConfig = {
  name: "onboarding",
  steps: [
    {
      id: "gender",
      type: "option",
      title: "What is your gender?",
      options: [
        {
          type: "default",
          label: "Male",
          icon: "MaleIcon",
          value: "male",
        },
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
      id: "achieve",
      type: "option",
      title: "What do you want to achieve?",
      description: "Choose all that apply",
      options: [
        {
          type: "checkable",
          label: "Have more energy",
          icon: "PowerIcon",
          value: "more_energy",
        },
        {
          type: "checkable",
          label: "Stop procrastinating",
          icon: "ProcrastinateIcon",
          value: "stop_procrastinating",
        },
        {
          type: "checkable",
          label: "Feel less overwhelmed",
          icon: "SickIcon",
          value: "less_overwhelmed",
        },
        {
          type: "checkable",
          label: "Calm my mind",
          icon: "CalmMindIcon",
          value: "calm_mind",
        },
        {
          type: "checkable",
          label: "Reconnect with myself",
          icon: "LoveIcon",
          value: "reconnect",
        },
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
      id: "tiredness",
      type: "option",
      title: "“I feel tired, even after sleeping or resting.”",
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
        {
          type: "default",
          label: "Agree",
          icon: "TickIcon",
          value: "agree",
        },
        {
          type: "default",
          label: "Strongly agree",
          icon: "DoubleTickIcon",
          value: "strongly_agree",
        },
      ],
    },
    {
      id: "energy_day",
      type: "option",
      title: "How is your energy during the day?",
      options: [
        {
          type: "default",
          label: "It drops right after I wake up",
          icon: "DropsWakeupIcon",
          value: "drops_after_wakeup",
        },
        {
          type: "default",
          label: "I crash in the afternoon",
          icon: "CrashAfternoonIcon",
          value: "crash_afternoon",
        },
        {
          type: "default",
          label: "I keep going, but feel like I’m on fumes",
          icon: "FumesIcon",
          value: "on_fumes",
        },
        {
          type: "default",
          label: "My body feels wired, my mind feels flat",
          icon: "WiredFlatIcon",
          value: "wired_flat",
        },
        {
          type: "default",
          label: "Energy? I don’t remember what that is",
          icon: "NoEnergyIcon",
          value: "no_energy",
        },
        {
          type: "default",
          label: "Feeling great, energy’s solid",
          icon: "GreatEnergyIcon",
          value: "great_energy",
        },
      ],
    },
    {
      id: "not_lazy",
      type: "feedback",
      title: "Not lazy. Just deeply tired.",
      description:
        "You’re running low — even rest doesn’t help. It’s not about motivation; it might be burnout.",
      img: "/onboarding/not_lazy.webp",
    },
    {
      id: "emotions_react",
      type: "option",
      title: "When emotions hit, you tend to…",
      options: [
        {
          type: "default",
          label: "Freeze or shut down",
          icon: "PowerEnterIcon",
          value: "freeze",
        },
        {
          type: "default",
          label: "Snap and regret it",
          icon: "EasyIcon",
          value: "snap_regret",
        },
        {
          type: "default",
          label: "Avoid everyone",
          icon: "TouchLessIcon",
          value: "avoid",
        },
        {
          type: "default",
          label: "Overanalyze it",
          icon: "OverthinkingIcon",
          value: "overanalyze",
        },
        {
          type: "default",
          label: "Try to pretend it didn’t happen",
          icon: "TheatreIcon",
          value: "pretend",
        },
      ],
    },
    {
      id: "mood_shifts",
      type: "option",
      title: "“My mood shifts fast, and I often don’t know why.”",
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
        {
          type: "default",
          label: "Agree",
          icon: "TickIcon",
          value: "agree",
        },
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
          label: "I feel anxious about “wasting” it",
          icon: "AnxiousIcon",
          value: "anxious_wasting",
        },
        {
          type: "default",
          label: "I can’t relax — mind keeps racing",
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
      id: "bad_day",
      type: "option",
      title: "How do you usually feel on a bad day?",
      description: "Choose all that apply",
      options: [
        {
          type: "checkable",
          label: "Numb or disconnected",
          icon: "NumbIcon",
          value: "numb_disconnected",
        },
        {
          type: "checkable",
          label: "Tired and just going through the motions",
          icon: "LowBatteryIcon",
          value: "tired_motions",
        },
        {
          type: "checkable",
          label: "Worried or overwhelmed",
          icon: "HeadacheIcon",
          value: "worried_overwhelmed",
        },
        {
          type: "checkable",
          label: "Irritated or easily annoyed",
          icon: "UnamusedFaceIcon",
          value: "irritated_annoyed",
        },
        {
          type: "checkable",
          label: "Tense or achy in my body",
          icon: "AbdominalPainIcon",
          value: "tense_achy",
        },
      ],
    },
    {
      id: "get_stuck",
      type: "feedback",
      title: "You get stuck in feelings you can’t explain",
      description:
        "Overthinking, guilt, or spirals don’t mean you’re broken — they mean you’re overwhelmed.",
      img: "/onboarding/get-stuck.webp",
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
          label: "I’m very structured — but it’s exhausting",
          icon: "StructuredExhaustingIcon",
          value: "structured_exhausting",
        },
        {
          type: "default",
          label: "Not really — I don’t think it’s a problem",
          icon: "NoProblemIcon",
          value: "not_problem",
        },
      ],
    },
    {
      id: "feel_off",
      type: "option",
      title: "“I don’t always know what I’m feeling — I just feel off.”",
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
        {
          type: "default",
          label: "Agree",
          icon: "TickIcon",
          value: "agree",
        },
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
      id: "mind_pressure",
      type: "option",
      title: "What does your mind feel like under pressure?",
      description: "Choose all that apply",
      options: [
        {
          type: "checkable",
          label: "I overthink everything",
          icon: "MentalChaosIcon",
          value: "overthink",
        },
        {
          type: "checkable",
          label: "I feel constant pressure to do more",
          icon: "MentalPressureIcon",
          value: "constant_pressure",
        },
        {
          type: "checkable",
          label: "I have a million tabs open in my mind",
          icon: "BrowserIcon",
          value: "million_tabs",
        },
        {
          type: "checkable",
          label: "I’m afraid to stop — I might fall apart",
          icon: "RunningManIcon",
          value: "afraid_stop",
        },
        {
          type: "checkable",
          label: "I wish someone checked in on me",
          icon: "HugIcon",
          value: "wish_checked_in",
        },
        {
          type: "checkable",
          label: "I know when to pause and reset",
          icon: "CalmMindIcon",
          value: "know_when_rest",
        },
      ],
    },
    {
      id: "make_space",
      type: "feedback",
      title: "Let’s make space for you",
      description:
        "You’re not broken — just overloaded. We’ll help you gently release what’s too much and reconnect with yourself.",
      img: "/onboarding/make-space.webp",
    },
    {
      id: "checkin_frequency",
      type: "option",
      title: "How often would you like to check in?",
      options: [
        {
          type: "default",
          label: "Daily",
          subLabel: "Small check-ins help build awareness",
          icon: "DailyIcon",
          value: "daily",
          isRecommended: true,
        },
        {
          type: "default",
          label: "A few times a week",
          subLabel: "Gentle rhythm, still helps spot changes",
          icon: "FewTimesIcon",
          value: "few_times_week",
        },
        {
          type: "default",
          label: "When I need it",
          subLabel: "No pressure — check in when it matters",
          icon: "WhenNeedIcon",
          value: "when_needed",
        },
        {
          type: "default",
          label: "I'll decide as I go",
          subLabel: "Go with the flow, follow your own pace",
          icon: "DecideAsGoIcon",
          value: "decide_as_go",
        },
      ],
    },
    {
      id: "checkin_time",
      type: "option",
      title: "When would you like to check in?",
      options: [
        {
          type: "default",
          label: "With morning coffee",
          subLabel: "Sets the tone and grounds you early",
          icon: "MorningCoffeeIcon",
          value: "morning_coffee",
        },
        {
          type: "default",
          label: "After work or tasks",
          subLabel: "A good pause to reflect and reset",
          icon: "AfterWorkIcon",
          value: "after_work",
        },
        {
          type: "default",
          label: "Before bed",
          subLabel: "You see the full picture of your day",
          icon: "BeforeBedIcon",
          value: "before_bed",
          isRecommended: true,
        },
        {
          type: "default",
          label: "No fixed time",
          subLabel: "Flexible — tune in when you feel like it",
          icon: "NoFixedTimeIcon",
          value: "no_fixed_time",
        },
      ],
    },
  ],
};
// const eventPayload = {
//     step_id: stepId,
//     step_title: step?.title ?? "",
//     selected_values: Array.isArray(values) ? values : [values],
//     timestamp: new Date().toISOString(),
//   };

//   // відправляєш в Amplitude
//   logAmplitudeEvent("onboarding_step_completed", eventPayload);
