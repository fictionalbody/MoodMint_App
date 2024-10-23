import { useEffect, useState } from 'react';

import Big from 'big.js';
import { isToday } from 'date-fns';
import { useUserMoodsByPeriodToTodayQuery } from '@/__generated__/graphql';

export const useUserAveragePeriodMood = (startDate: Date) => {
  const [averageMood, setAverageMood] = useState<null | number>(null);
  const [isMoodToday, setIsMoodToday] = useState(false);
  const { data: moods, ...userMoodsQuery } = useUserMoodsByPeriodToTodayQuery({
    variables: { startDate },
  });

  useEffect(() => {
    if (!moods?.userMoodsByPeriodToToday) return;

    const accAverageMood = moods.userMoodsByPeriodToToday.reduce(
      (acc, mood) => {
        const a = new Big(acc);
        const b = new Big(mood.rating);

        acc = a.plus(b).toNumber();

        !isMoodToday && isToday(mood.createdAt) && setIsMoodToday(true);

        return acc;
      },
      0
    );

    const a = new Big(accAverageMood);
    const b = new Big(moods.userMoodsByPeriodToToday.length);
    setAverageMood(new Big(a.div(b).toFixed(1)).toNumber());
  }, [moods]);

  return {
    ...userMoodsQuery,
    data: {
      rating: averageMood,
      isMoodToday,
    },
  };
};
