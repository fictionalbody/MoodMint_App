import { Radio, RadioChangeEvent, Typography } from 'antd';

import { moodCounts } from './WeekMood.constants';
import { moodsHooks } from '@/core/mood';
import { startOfWeek } from 'date-fns';
import { useMoodByRatingMutation } from '@/__generated__/graphql';

const { useUserAveragePeriodMood } = moodsHooks;
const { Paragraph } = Typography;

export const WeekMood = () => {
  const {
    loading: averageMoodLoading,
    data: averageMood,
    refetch: refetchMoods,
  } = useUserAveragePeriodMood(startOfWeek(new Date(), { weekStartsOn: 1 }));

  const [moodByRatingMutation] = useMoodByRatingMutation({
    onCompleted: async () => await refetchMoods(),
  });

  const onChangeRadio = (e: RadioChangeEvent) => {
    moodByRatingMutation({
      variables: { rating: parseInt(e.target.value) },
    });
  };
  return (
    <div className="">
      <Paragraph>
        Your average mood score for the week: {averageMood.rating}
      </Paragraph>

      {
        //TODO: CHECK if user does not estimate today
      }
      {!averageMood.isMoodToday && !averageMoodLoading && (
        <Radio.Group
          options={moodCounts}
          optionType="button"
          onChange={onChangeRadio}
        />
      )}
    </div>
  );
};
