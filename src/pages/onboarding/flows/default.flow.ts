import type { FunnelFlowConfig } from "@/core/entities/funnel";

export const DEFAULT_ONBOARDING_FLOW: FunnelFlowConfig = {
  name: "default",
  steps: [
    // ── Init screen ───────────────────────────────────────────
    { id: "init", type: "screen" },

    // ── Quiz ──────────────────────────────────────────────────
    {
      id: "gender",
      type: "option",
      title: "What is your gender?",
      options: [
        { type: "default", label: "Male", icon: "MaleIcon", value: "male" },
        { type: "default", label: "Female", icon: "FemaleIcon", value: "female" },
        { type: "default", label: "Other", icon: "GenderOtherIcon", value: "other" },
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
        { type: "checkable", label: "Have more energy", icon: "PowerIcon", value: "more_energy" },
        { type: "checkable", label: "Stop procrastinating", icon: "ProcrastinateIcon", value: "stop_procrastinating" },
        { type: "checkable", label: "Feel less overwhelmed", icon: "SickIcon", value: "less_overwhelmed" },
        { type: "checkable", label: "Calm my mind", icon: "CalmMindIcon", value: "calm_mind" },
        { type: "checkable", label: "Reconnect with myself", icon: "LoveIcon", value: "reconnect" },
      ],
    },
    {
      id: "tasks",
      type: "option",
      title: "Which type of tasks feel hardest for you lately?",
      description: "Work, daily chores, or social activities",
      options: [
        { type: "default", label: "Starting even small tasks", icon: "VideoIcon", value: "starting_small" },
        { type: "default", label: "Finishing anything", icon: "FinishFlagIcon", value: "finishing_anything" },
        { type: "default", label: "Making yourself rest", icon: "RestIcon", value: "making_rest" },
        { type: "default", label: "Doing things you used to enjoy", icon: "HeartIcon", value: "used_to_enjoy" },
        { type: "default", label: "I have no problems with any task", icon: "CheckMarkIcon", value: "no_problems" },
      ],
    },
    {
      id: "tiredness",
      type: "option",
      title: "\u201cI feel tired, even after sleeping or resting.\u201d",
      description: "How much does this resonate?",
      options: [
        { type: "default", label: "Strongly disagree", icon: "TrafficSignalIcon", value: "strongly_disagree" },
        { type: "default", label: "Disagree", icon: "DisableIcon", value: "disagree" },
        { type: "default", label: "Neutral", icon: "NeutralIcon", value: "neutral" },
        { type: "default", label: "Agree", icon: "TickIcon", value: "agree" },
        { type: "default", label: "Strongly agree", icon: "DoubleTickIcon", value: "strongly_agree" },
      ],
    },
    {
      id: "energy_day",
      type: "option",
      title: "How is your energy during the day?",
      options: [
        { type: "default", label: "It drops right after I wake up", icon: "DropsWakeupIcon", value: "drops_after_wakeup" },
        { type: "default", label: "I crash in the afternoon", icon: "CrashAfternoonIcon", value: "crash_afternoon" },
        { type: "default", label: "I keep going, but feel like I\u2019m on fumes", icon: "FumesIcon", value: "on_fumes" },
        { type: "default", label: "My body feels wired, my mind feels flat", icon: "WiredFlatIcon", value: "wired_flat" },
        { type: "default", label: "Energy? I don\u2019t remember what that is", icon: "NoEnergyIcon", value: "no_energy" },
        { type: "default", label: "Feeling great, energy\u2019s solid", icon: "GreatEnergyIcon", value: "great_energy" },
      ],
    },
    {
      id: "not_lazy",
      type: "feedback",
      title: "Not lazy. Just deeply tired.",
      description: "You\u2019re running low \u2014 even rest doesn\u2019t help. It\u2019s not about motivation; it might be burnout.",
      img: "/onboarding/not_lazy.webp",
      contentRules: [
        {
          when: { achieve: ["calm_mind"], tiredness: ["agree", "strongly_agree"] },
          content: {
            title: "Your mind needs a break",
            description: "You\u2019re carrying more than you realize. The constant mental load is draining your energy \u2014 let\u2019s work on calming it down.",
          },
        },
        {
          when: { energy_day: ["no_energy", "drops_after_wakeup"] },
          content: {
            title: "Your energy tank is empty",
            description: "Waking up already drained isn\u2019t normal. Your body is asking for something deeper than sleep.",
          },
        },
      ],
      fallback: {
        title: "Not lazy. Just deeply tired.",
        description: "You\u2019re running low \u2014 even rest doesn\u2019t help. It\u2019s not about motivation; it might be burnout.",
      },
    },
    {
      id: "emotions_react",
      type: "option",
      title: "When emotions hit, you tend to\u2026",
      options: [
        { type: "default", label: "Freeze or shut down", icon: "PowerEnterIcon", value: "freeze" },
        { type: "default", label: "Snap and regret it", icon: "EasyIcon", value: "snap_regret" },
        { type: "default", label: "Avoid everyone", icon: "TouchLessIcon", value: "avoid" },
        { type: "default", label: "Overanalyze it", icon: "OverthinkingIcon", value: "overanalyze" },
        { type: "default", label: "Try to pretend it didn\u2019t happen", icon: "TheatreIcon", value: "pretend" },
      ],
    },
    {
      id: "mood_shifts",
      type: "option",
      title: "\u201cMy mood shifts fast, and I often don\u2019t know why.\u201d",
      description: "How much does this resonate?",
      options: [
        { type: "default", label: "Strongly disagree", icon: "TrafficSignalIcon", value: "strongly_disagree" },
        { type: "default", label: "Disagree", icon: "DisableIcon", value: "disagree" },
        { type: "default", label: "Neutral", icon: "NeutralIcon", value: "neutral" },
        { type: "default", label: "Agree", icon: "TickIcon", value: "agree" },
        { type: "default", label: "Strongly agree", icon: "DoubleTickIcon", value: "strongly_agree" },
      ],
    },
    {
      id: "free_time",
      type: "option",
      title: "How does your free time feel lately?",
      options: [
        { type: "default", label: "I feel anxious about \u201cwasting\u201d it", icon: "AnxiousIcon", value: "anxious_wasting" },
        { type: "default", label: "I can\u2019t relax \u2014 mind keeps racing", icon: "CantRelaxIcon", value: "cant_relax" },
        { type: "default", label: "I feel frozen, no will to do anything", icon: "FrozenIcon", value: "frozen_no_will" },
        { type: "default", label: "I enjoy it and feel restored", icon: "RestoredIcon", value: "enjoy_restored" },
      ],
    },
    {
      id: "bad_day",
      type: "option",
      title: "How do you usually feel on a bad day?",
      description: "Choose all that apply",
      options: [
        { type: "checkable", label: "Numb or disconnected", icon: "NumbIcon", value: "numb_disconnected" },
        { type: "checkable", label: "Tired and just going through the motions", icon: "LowBatteryIcon", value: "tired_motions" },
        { type: "checkable", label: "Worried or overwhelmed", icon: "HeadacheIcon", value: "worried_overwhelmed" },
        { type: "checkable", label: "Irritated or easily annoyed", icon: "UnamusedFaceIcon", value: "irritated_annoyed" },
        { type: "checkable", label: "Tense or achy in my body", icon: "AbdominalPainIcon", value: "tense_achy" },
      ],
    },
    {
      id: "get_stuck",
      type: "feedback",
      title: "You get stuck in feelings you can\u2019t explain",
      description: "Overthinking, guilt, or spirals don\u2019t mean you\u2019re broken \u2014 they mean you\u2019re overwhelmed.",
      img: "/onboarding/get-stuck.webp",
      contentRules: [
        {
          when: { emotions_react: ["overanalyze"], mood_shifts: ["agree", "strongly_agree"] },
          content: {
            title: "Trapped in your own head",
            description: "When emotions come fast and you can\u2019t stop analyzing them, everything feels louder. You\u2019re not broken \u2014 just overwhelmed by too much input.",
          },
        },
        {
          when: { emotions_react: ["freeze"] },
          content: {
            title: "It\u2019s okay to feel stuck",
            description: "Shutting down is your mind\u2019s way of protecting you. Let\u2019s find safer ways to process what\u2019s happening inside.",
          },
        },
      ],
    },
    {
      id: "disorganized",
      type: "option",
      title: "Is your space and schedule often disorganized?",
      options: [
        { type: "default", label: "Yes, my environment reflects my mental chaos", icon: "ChaosIcon", value: "mental_chaos" },
        { type: "default", label: "I try to stay organized but often fail", icon: "OrganizedFailIcon", value: "organized_fail" },
        { type: "default", label: "I avoid structure altogether", icon: "AvoidStructureIcon", value: "avoid_structure" },
        { type: "default", label: "I\u2019m very structured \u2014 but it\u2019s exhausting", icon: "StructuredExhaustingIcon", value: "structured_exhausting" },
        { type: "default", label: "Not really \u2014 I don\u2019t think it\u2019s a problem", icon: "NoProblemIcon", value: "not_problem" },
      ],
    },
    {
      id: "feel_off",
      type: "option",
      title: "\u201cI don\u2019t always know what I\u2019m feeling \u2014 I just feel off.\u201d",
      description: "How much does this resonate?",
      options: [
        { type: "default", label: "Strongly disagree", icon: "TrafficSignalIcon", value: "strongly_disagree" },
        { type: "default", label: "Disagree", icon: "DisableIcon", value: "disagree" },
        { type: "default", label: "Neutral", icon: "NeutralIcon", value: "neutral" },
        { type: "default", label: "Agree", icon: "TickIcon", value: "agree" },
        { type: "default", label: "Strongly agree", icon: "DoubleTickIcon", value: "strongly_agree" },
      ],
    },
    {
      id: "present_connected",
      type: "option",
      title: "How present and connected are you now?",
      description: "Choose all that apply",
      options: [
        { type: "checkable", label: "I feel mentally foggy", icon: "FrustrationIcon", value: "mentally_foggy" },
        { type: "checkable", label: "I lose time scrolling or zoning out", icon: "ScrollPhoneIcon", value: "lose_time_scrolling" },
        { type: "checkable", label: "I forget to eat or drink", icon: "NoFastFoodIcon", value: "forget_eat_drink" },
        { type: "checkable", label: "I feel flat \u2014 neither happy nor sad", icon: "NeutralIcon", value: "flat_feeling" },
        { type: "checkable", label: "I usually feel grounded and aware of myself", icon: "AwarenessIcon", value: "grounded_aware" },
      ],
    },
    {
      id: "mind_pressure",
      type: "option",
      title: "What does your mind feel like under pressure?",
      description: "Choose all that apply",
      options: [
        { type: "checkable", label: "I overthink everything", icon: "MentalChaosIcon", value: "overthink" },
        { type: "checkable", label: "I feel constant pressure to do more", icon: "MentalPressureIcon", value: "constant_pressure" },
        { type: "checkable", label: "I have a million tabs open in my mind", icon: "BrowserIcon", value: "million_tabs" },
        { type: "checkable", label: "I\u2019m afraid to stop \u2014 I might fall apart", icon: "RunningManIcon", value: "afraid_stop" },
        { type: "checkable", label: "I wish someone checked in on me", icon: "HugIcon", value: "wish_checked_in" },
        { type: "checkable", label: "I know when to pause and reset", icon: "CalmMindIcon", value: "know_when_rest" },
      ],
    },
    {
      id: "make_space",
      type: "feedback",
      title: "Let\u2019s make space for you",
      description: "You\u2019re not broken \u2014 just overloaded. We\u2019ll help you gently release what\u2019s too much and reconnect with yourself.",
      img: "/onboarding/make-space.webp",
    },
    {
      id: "checkin_frequency",
      type: "option",
      title: "How often would you like to check in?",
      options: [
        { type: "default", label: "Daily", subLabel: "Small check-ins help build awareness", icon: "DailyIcon", value: "daily", isRecommended: true },
        { type: "default", label: "A few times a week", subLabel: "Gentle rhythm, still helps spot changes", icon: "FewTimesIcon", value: "few_times_week" },
        { type: "default", label: "When I need it", subLabel: "No pressure \u2014 check in when it matters", icon: "WhenNeedIcon", value: "when_needed" },
        { type: "default", label: "I\u2019ll decide as I go", subLabel: "Go with the flow, follow your own pace", icon: "DecideAsGoIcon", value: "decide_as_go" },
      ],
    },
    {
      id: "checkin_time",
      type: "option",
      title: "When would you like to check in?",
      options: [
        { type: "default", label: "With morning coffee", subLabel: "Sets the tone and grounds you early", icon: "MorningCoffeeIcon", value: "morning_coffee" },
        { type: "default", label: "After work or tasks", subLabel: "A good pause to reflect and reset", icon: "AfterWorkIcon", value: "after_work" },
        { type: "default", label: "Before bed", subLabel: "You see the full picture of your day", icon: "BeforeBedIcon", value: "before_bed", isRecommended: true },
        { type: "default", label: "No fixed time", subLabel: "Flexible \u2014 tune in when you feel like it", icon: "NoFixedTimeIcon", value: "no_fixed_time" },
      ],
    },

    // ── Post-quiz screens ─────────────────────────────────────
    { id: "summary", type: "screen" },
    { id: "praise", type: "screen" },
    { id: "plan", type: "screen" },
    { id: "whatGet", type: "screen", hideContinueButton: true },
  ],
};
