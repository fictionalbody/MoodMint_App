import { MetricItemDto } from "@/generated-base-api/data-contracts";

export const FALLBACK_METRICS: MetricItemDto[] = [
  {
    id: "energy",
    label: "Emotional Awareness",
    value: 62,
    description: "A solid foundation. Awareness is what makes change possible.",
  },
  {
    id: "resilience",
    label: "Stress Resilience",
    value: 55,
    description:
      "Room to grow here. Even small daily habits compound into real strength.",
  },
  {
    id: "clarity",
    label: "Mental Energy",
    value: 58,
    description:
      "Your most valuable resource. Identifying what drains you is the first win.",
  },
  {
    id: "balance",
    label: "Life Balance",
    value: 60,
    description: "Balance isn't perfection. It's knowing where to focus next.",
  },
];

export const FALLBACK_INSIGHT =
  "You're on the right path. Building self-awareness is the first step toward lasting emotional well-being.";
