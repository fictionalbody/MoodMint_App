import dayjs from "dayjs";

export const MOOD_LOOPBACK_CONFIG = () => ({
  MAX_DATE: dayjs().subtract(1, "month").startOf("month").toISOString(),
  MAX_ITEMS: 62,
});
