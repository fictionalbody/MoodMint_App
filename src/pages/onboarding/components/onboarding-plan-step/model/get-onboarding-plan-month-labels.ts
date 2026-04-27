import dayjs from "dayjs";

const GOAL_OFFSET_WEEKS = 4;

export function getGoalMonthLabel(): string {
  return new Intl.DateTimeFormat(undefined, {
    month: "long",
    year: "numeric",
  }).format(dayjs().add(GOAL_OFFSET_WEEKS, "week").toDate());
}

export function getMonthLabels(): [string, string] {
  return ["TODAY", "FUTURE"];
}
