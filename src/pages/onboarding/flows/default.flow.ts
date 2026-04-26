import type { FunnelFlowConfig } from "@/core/entities/funnel";

export const DEFAULT_ONBOARDING_FLOW: FunnelFlowConfig = {
  name: "default",
  steps: [
    // Extended/archived steps (gender, age, tasks, mood_shifts, free_time,
    // not_lazy, get_stuck, disorganized, feel_off, present_connected, make_space)
    // are preserved in flows/extended.flow.steps.ts

    // ── Init screen ───────────────────────────────────────────
    { id: "init", type: "screen" },

    // ── Quiz ──────────────────────────────────────────────────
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
      id: "tiredness",
      type: "option",
      title: "\u201cI feel tired, even after sleeping or resting.\u201d",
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
          label: "I keep going, but feel like I\u2019m on fumes",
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
          label: "Energy? I don\u2019t remember what that is",
          icon: "NoEnergyIcon",
          value: "no_energy",
        },
        {
          type: "default",
          label: "Feeling great, energy\u2019s solid",
          icon: "GreatEnergyIcon",
          value: "great_energy",
        },
      ],
    },
    {
      id: "emotions_react",
      type: "option",
      title: "When emotions hit, you tend to\u2026",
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
          label: "Try to pretend it didn\u2019t happen",
          icon: "TheatreIcon",
          value: "pretend",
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
          label: "I\u2019m afraid to stop \u2014 I might fall apart",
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
          subLabel: "No pressure \u2014 check in when it matters",
          icon: "WhenNeedIcon",
          value: "when_needed",
        },
        {
          type: "default",
          label: "I\u2019ll decide as I go",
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
          subLabel: "Flexible \u2014 tune in when you feel like it",
          icon: "NoFixedTimeIcon",
          value: "no_fixed_time",
        },
      ],
    },
    {
      id: "personal-summary",
      type: "personal-summary",
      calculatingTitle: "Analyzing your profile",
      title: "Personal Summary",
      description: "Based on your answers, here is your mental profile",
    },

    // ── Post-quiz screens ─────────────────────────────────────
    { id: "praise", type: "screen" },
    {
      id: "plan",
      type: "screen",
      title: "Your mood has a brighter path ahead",
      description:
        "Based on your answers, people like you typically feel a real shift by {goalMonth}",
    },

    // ── Email + Paywall ─────────────────────────────────────
    {
      id: "email",
      type: "input",
      inputType: "email",
      title: "Enter your email to get started",
      description: "We'll use this to set up your account",
      placeholder: "your@email.com",
      validation: {
        required: true,
        pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
        message: "Please enter a valid email",
      },
    },
    {
      id: "whatGet",
      type: "screen",
      title: "What you get",
    },
    {
      id: "paywall",
      type: "paywall",
      hideContinueButton: true,
      title: "Your moods have a story.",
      description:
        "Most people guess how they feel. You're about to actually know.",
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
  ],
};
