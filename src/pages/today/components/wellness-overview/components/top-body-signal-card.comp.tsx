import { SummaryCard, SummaryCardSkeleton } from "@/components";
import { feelingsHooks, feelingsQueries } from "@/core/entities/feelings";

import { BodyIcon } from "@/icons";
import { Col } from "antd";
import dayjs from "dayjs";
import { feelingTips } from "../wellness-overview.comp.const";
import { useEffect } from "react";

const from = dayjs().startOf("day").subtract(7, "day").toISOString();
const params = { from };

interface TopBodySignalCardProps {
  onEmptyData?: () => void;
}

export const TopBodySignalCard: React.FC<TopBodySignalCardProps> = ({
  onEmptyData,
}) => {
  const {
    isLoading: isLoadingFeelings,
    data: feelings,
    isSuccess,
    isError,
  } = feelingsQueries.useFeelingsQuery({ params });
  const { mostFrequentFeeling, isLoading: isLoadingFrequentFeeling } =
    feelingsHooks.useMostFrequentFeeling(feelings?.feelings);

  useEffect(() => {
    if (
      (isSuccess || isError) &&
      !mostFrequentFeeling &&
      !isLoadingFrequentFeeling &&
      onEmptyData
    ) {
      onEmptyData();
    }
  }, [isLoadingFeelings, mostFrequentFeeling, onEmptyData]);

  if (isLoadingFeelings) return <SummaryCardSkeleton />;
  if (!mostFrequentFeeling) return null;

  return (
    <Col span={24}>
      <SummaryCard
        iconTitle={<BodyIcon />}
        title="Top body signal:"
        summary={mostFrequentFeeling.name}
      >
        {feelingTips[mostFrequentFeeling.name]}
      </SummaryCard>
    </Col>
  );
};
