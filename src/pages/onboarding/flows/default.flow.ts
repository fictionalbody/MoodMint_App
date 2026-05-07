import type { FunnelFlowConfig } from "@/core/entities/funnel";
import { EMAIL_FORMAT_REGEX } from "@/utils/email-format";

export const DEFAULT_ONBOARDING_FLOW: FunnelFlowConfig = {
  name: "default",
  steps: [
    // Extended/archived steps (tasks, mood_shifts, free_time, not_lazy,
    // get_stuck, disorganized, feel_off, present_connected, make_space)
    // are preserved in flows/extended.flow.steps.ts

    // ── Init screen ───────────────────────────────────────────
    { id: "init", type: "screen" },

    // ── Context ────────────────────────────────────────────────
    {
      id: "gender",
      type: "option",
      title: "Which gender should we consider when personalizing your plan?",
      description:
        "Optional, but it can help us make your summary feel more relevant.",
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
          label: "Non-binary or another gender",
          icon: "GenderOtherIcon",
          value: "non_binary_or_another",
        },
        {
          type: "default",
          label: "Prefer not to say",
          icon: "ShrugIcon",
          value: "prefer_not_to_say",
        },
      ],
    },
    {
      id: "age",
      type: "option",
      title: "What is your age range?",
      description:
        "This gives us useful context for your mood and energy patterns.",
      options: [
        { type: "default", label: "18-24", value: "18-24" },
        { type: "default", label: "25-34", value: "25-34" },
        { type: "default", label: "35-44", value: "35-44" },
        { type: "default", label: "45-54", value: "45-54" },
        { type: "default", label: "55-64", value: "55-64" },
        { type: "default", label: "65+", value: "65+" },
        {
          type: "default",
          label: "Prefer not to say",
          value: "prefer_not_to_say",
        },
      ],
    },

    // ── Goal ───────────────────────────────────────────────────
    {
      id: "achieve",
      type: "option",
      title: "What would you most like to feel more of?",
      description:
        "Choose all that fit. This becomes the direction of your plan.",
      options: [
        {
          type: "checkable",
          label: "More steady energy",
          icon: "PowerIcon",
          value: "steady_energy",
        },
        {
          type: "checkable",
          label: "Less procrastination",
          icon: "ProcrastinateIcon",
          value: "less_procrastination",
        },
        {
          type: "checkable",
          label: "Less overwhelm",
          icon: "SickIcon",
          value: "less_overwhelmed",
        },
        {
          type: "checkable",
          label: "A calmer mind",
          icon: "CalmMindIcon",
          value: "calm_mind",
        },
        {
          type: "checkable",
          label: "A stronger connection with myself",
          icon: "LoveIcon",
          value: "reconnect",
        },
      ],
    },

    // ── Current state ──────────────────────────────────────────
    {
      id: "tiredness",
      type: "option",
      title: 'How true does this feel: "I feel tired even after resting"?',
      description: "This helps us understand your baseline energy.",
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
      id: "sleep_rest",
      type: "option",
      title: "How does sleep or rest usually affect you?",
      description: "Pick the closest match.",
      options: [
        {
          type: "default",
          label: "I wake up feeling restored",
          icon: "RestIcon",
          value: "wake_restored",
        },
        {
          type: "default",
          label: "Sleep helps, but not enough",
          icon: "LowBatteryIcon",
          value: "sleep_helps_not_enough",
        },
        {
          type: "default",
          label: "My body rests, but my mind keeps running",
          icon: "MentalChaosIcon",
          value: "mind_keeps_running",
        },
        {
          type: "default",
          label: "Rest feels hard to allow",
          icon: "RunningManIcon",
          value: "rest_hard_to_allow",
        },
        {
          type: "default",
          label: "I am not sure what real rest feels like",
          icon: "ShrugIcon",
          value: "not_sure_real_rest",
        },
      ],
    },
    {
      id: "energy_day",
      type: "option",
      title: "What happens to your energy during the day?",
      description: "This helps shape your energy score and next steps.",
      options: [
        {
          type: "default",
          label: "It drops right after I wake up",
          icon: "LowBatteryIcon",
          value: "drops_after_wakeup",
        },
        {
          type: "default",
          label: "I crash in the afternoon",
          icon: "LowBatteryIcon",
          value: "crash_afternoon",
        },
        {
          type: "default",
          label: "I keep going, but I feel like I am on fumes",
          icon: "RunningManIcon",
          value: "on_fumes",
        },
        {
          type: "default",
          label: "My body feels wired, my mind feels flat",
          icon: "BodyIcon",
          value: "wired_flat",
        },
        {
          type: "default",
          label: "Energy? I do not remember what that is",
          icon: "FrustrationIcon",
          value: "no_energy",
        },
        {
          type: "default",
          label: "My energy feels solid most days",
          icon: "CheckMarkIcon",
          value: "great_energy",
        },
      ],
    },
    {
      id: "emotions_react",
      type: "option",
      title: "When emotions get intense, what do you usually do?",
      description:
        "There is no right answer. This helps us read your coping pattern.",
      options: [
        {
          type: "default",
          label: "Freeze or shut down",
          icon: "PowerEnterIcon",
          value: "freeze",
        },
        {
          type: "default",
          label: "Snap, then regret it",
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
          label: "Pretend it did not happen",
          icon: "TheatreIcon",
          value: "pretend",
        },
      ],
    },
    {
      id: "bad_day",
      type: "option",
      title: "On a hard day, what shows up most?",
      description:
        "Choose all that fit. These patterns help personalize your summary.",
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
      id: "mind_pressure",
      type: "option",
      title: "What does your mind feel like under pressure?",
      description:
        "Choose all that fit. This shapes your mental clarity score.",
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
          label: "I am afraid to stop because I might fall apart",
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

    // ── Drivers and capacity ───────────────────────────────────
    {
      id: "main_stressor",
      type: "option",
      title: "What feels like the biggest source of pressure right now?",
      description:
        "This helps your summary point to the real driver, not a generic mood label.",
      options: [
        {
          type: "default",
          label: "Work, studies, or responsibilities",
          icon: "MentalPressureIcon",
          value: "work_studies_responsibilities",
        },
        {
          type: "default",
          label: "Relationships or feeling unsupported",
          icon: "HugIcon",
          value: "relationships_unsupported",
        },
        {
          type: "default",
          label: "Too much screen time or mental noise",
          icon: "BrowserIcon",
          value: "screen_time_noise",
        },
        {
          type: "default",
          label: "My body, sleep, or health",
          icon: "BodyIcon",
          value: "body_sleep_health",
        },
        {
          type: "default",
          label: "I cannot name one clear thing",
          icon: "ShrugIcon",
          value: "unclear",
        },
      ],
    },
    {
      id: "routine_capacity",
      type: "option",
      title: "How much structure feels realistic for you right now?",
      description: "We will keep your next steps within this capacity.",
      options: [
        {
          type: "default",
          label: "Tiny steps only",
          subLabel: "I need this to feel very easy",
          icon: "CheckMarkIcon",
          value: "tiny_steps",
        },
        {
          type: "default",
          label: "A gentle routine",
          subLabel: "A small rhythm could help",
          icon: "CalmIcon",
          value: "gentle_routine",
          isRecommended: true,
        },
        {
          type: "default",
          label: "Clear structure",
          subLabel: "I want a plan I can follow",
          icon: "FinishFlagIcon",
          value: "clear_structure",
        },
        {
          type: "default",
          label: "Flexible support",
          subLabel: "I need room to adapt day by day",
          icon: "AwarenessIcon",
          value: "flexible_support",
        },
      ],
    },
    {
      id: "support_style",
      type: "option",
      title: "What kind of support would feel most helpful?",
      description:
        "This helps us frame your plan in a way you are more likely to use.",
      options: [
        {
          type: "default",
          label: "Gentle reminders",
          icon: "HugIcon",
          value: "gentle_reminders",
        },
        {
          type: "default",
          label: "Clear insights about my patterns",
          icon: "AwarenessIcon",
          value: "clear_insights",
          isRecommended: true,
        },
        {
          type: "default",
          label: "Quick exercises when I feel overwhelmed",
          icon: "CalmMindIcon",
          value: "quick_exercises",
        },
        {
          type: "default",
          label: "A simple place to unload my thoughts",
          icon: "EmotionIcon",
          value: "unload_thoughts",
        },
      ],
    },

    // ── Habit preference ───────────────────────────────────────
    {
      id: "checkin_frequency",
      type: "option",
      title: "What check-in rhythm feels doable?",
      description:
        "You can change this later. Start with what feels realistic.",
      options: [
        {
          type: "default",
          label: "Daily",
          subLabel: "Small check-ins help build awareness",
          icon: "CheckMarkIcon",
          value: "daily",
          isRecommended: true,
        },
        {
          type: "default",
          label: "A few times a week",
          subLabel: "Gentle rhythm, still helps spot changes",
          icon: "CalmIcon",
          value: "few_times_week",
        },
        {
          type: "default",
          label: "When I need it",
          subLabel: "No pressure - check in when it matters",
          icon: "AwarenessIcon",
          value: "when_needed",
        },
        {
          type: "default",
          label: "I will decide as I go",
          subLabel: "Go with the flow, follow your own pace",
          icon: "ShrugIcon",
          value: "decide_as_go",
        },
      ],
    },
    {
      id: "checkin_time",
      type: "option",
      title: "When would a check-in fit your day best?",
      description: "This helps us suggest a habit that does not feel forced.",
      options: [
        {
          type: "default",
          label: "With morning coffee",
          subLabel: "Sets the tone and grounds you early",
          icon: "CalmIcon",
          value: "morning_coffee",
        },
        {
          type: "default",
          label: "After work or tasks",
          subLabel: "A good pause to reflect and reset",
          icon: "RestIcon",
          value: "after_work",
        },
        {
          type: "default",
          label: "Before bed",
          subLabel: "You see the full picture of your day",
          icon: "AwarenessIcon",
          value: "before_bed",
          isRecommended: true,
        },
        {
          type: "default",
          label: "No fixed time",
          subLabel: "Flexible - tune in when you feel like it",
          icon: "ShrugIcon",
          value: "no_fixed_time",
        },
      ],
    },
    {
      id: "email",
      type: "input",
      inputType: "email",
      title: "Enter your email to see your\nPersonal Summary",
      description:
        "Use an address you can access: we will create your account with it and send subscription access instructions there.",
      placeholder: "Enter your email",
      validation: {
        required: true,
        pattern: EMAIL_FORMAT_REGEX.source,
        message: "Please enter a valid email address",
      },
    },
    {
      id: "personal-summary",
      type: "personal-summary",
      calculatingTitle: "Building your personal mood profile",
      title: "Your Personal Summary",
      description:
        "Based on your answers, here is what your mood and energy patterns suggest.",
    },

    // ── Post-quiz screens ─────────────────────────────────────
    { id: "praise", type: "screen" },
    {
      id: "plan",
      type: "screen",
      title: "Your mood plan is ready",
      description:
        "Your next four weeks start with simple check-ins and lead toward clearer mood patterns.",
    },

    // ── Paywall ───────────────────────────────────────────────
    {
      id: "whatGet",
      type: "screen",
      title: "What you get",
    },
    {
      id: "paywall",
      type: "paywall",
      hideContinueButton: true,
      title: "Choose your plan",
      description:
        "Continue now to get your personalized mood plan, daily check-ins, guided journaling, and insights built from your answers.",
      defaultSelectedPlanId: "yearly",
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
          badge: "Best Value",
        },
      ],
    },
    {
      id: "activation-status",
      type: "activation-status",
      title: "Subscription activation",
      description:
        "Waiting for payment confirmation. You will receive an email at your address.",
    },
    { id: "instruction", type: "screen" },
  ],
};
