import { useEffect, useState } from "react";

import Big from "big.js";
import dayjs from "dayjs";
import { moodsQueries } from "..";

export const useUserAveragePeriodMood = (startDate: string) => {
  const [averageMood, setAverageMood] = useState<null | number>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [moodToday, setMoodToday] = useState<null | number>(null);
  const { data, ...userMoodsQuery } = moodsQueries.useMoodsQuery({
    from: startDate,
  });

  useEffect(() => {
    if (!data) return;

    const totalRatingMood = data.moods.reduce((acc, mood) => {
      const a = new Big(acc);
      const b = new Big(mood.rating);

      acc = a.plus(b).toNumber();

      moodToday === null &&
        dayjs().isSame(mood.createdAt, "day") &&
        setMoodToday(mood.rating);

      return acc;
    }, 0);

    const a = new Big(totalRatingMood);
    const b = new Big(data.moods.length);
    const sumAverageMood =
      totalRatingMood === 0 ? null : new Big(a.div(b).toFixed(1)).toNumber();

    setIsSuccess(true);
    setAverageMood(sumAverageMood);
  }, [data]);

  return {
    ...userMoodsQuery,
    data: {
      rating: averageMood,
      today: moodToday,
    },
    isSuccess,
  };
};
