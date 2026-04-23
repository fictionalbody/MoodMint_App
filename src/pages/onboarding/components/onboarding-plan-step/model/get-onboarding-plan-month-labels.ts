import dayjs from "dayjs";

const GOAL_OFFSET_MONTHS = 2;

export function getGoalMonthLabel(): string {
  return new Intl.DateTimeFormat(undefined, {
    month: "long",
    year: "numeric",
  }).format(dayjs().add(GOAL_OFFSET_MONTHS, "month").toDate());
}

export function getMonthLabels(): [string, string] {
  const fmt = new Intl.DateTimeFormat(undefined, { month: "long" });
  return [
    fmt.format(dayjs().toDate()).toUpperCase(),
    fmt.format(dayjs().add(GOAL_OFFSET_MONTHS, "month").toDate()).toUpperCase(),
  ];
}
