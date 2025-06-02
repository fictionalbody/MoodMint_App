import { BodyIcon } from "@/icons";
import { Col } from "antd";
import { FeelingDto } from "@/generated-base-api/data-contracts";
import { SummaryCard } from "@/components";
import { feelingTips } from "../wellness-overview.comp.const";
import { feelingsHooks } from "@/core/entities/feelings";

interface TopBodySignalCardProps {
  feelings?: FeelingDto[];
}

export const TopBodySignalCard: React.FC<TopBodySignalCardProps> = ({
  feelings,
}) => {
  const { mostFrequentFeeling } =
    feelingsHooks.useMostFrequentFeeling(feelings);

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
