import { useEffect, useState } from 'react';

import Big from 'big.js';
import dayjs from 'dayjs';
import { useUserMoodsByPeriodToTodayQuery } from '@/__generated__/graphql';

export const useUserAveragePeriodMood = (startDate: Date) => {
  const [averageMood, setAverageMood] = useState<null | number>(null);
  const [moodToday, setMoodToday] = useState<null | number>(null);
  const { data: moods, ...userMoodsQuery } = useUserMoodsByPeriodToTodayQuery({
    variables: { startDate },
  });

  useEffect(() => {
    if (!moods?.userMoodsByPeriodToToday) return;

    const totalRatingMood = moods.userMoodsByPeriodToToday.reduce(
      (acc, mood) => {
        const a = new Big(acc);
        const b = new Big(mood.rating);

        acc = a.plus(b).toNumber();

        moodToday === null &&
          dayjs().isSame(mood.createdAt, 'day') &&
          setMoodToday(mood.rating);

        return acc;
      },
      0
    );

    const a = new Big(totalRatingMood);
    const b = new Big(moods.userMoodsByPeriodToToday.length);
    const sumAverageMood =
      totalRatingMood === 0 ? null : new Big(a.div(b).toFixed(1)).toNumber();

    setAverageMood(sumAverageMood);
  }, [moods]);

  return {
    ...userMoodsQuery,
    data: {
      rating: averageMood,
      today: moodToday,
    },
  };
};
