import { Card } from "antd";
import React from "react";
import { TagsList, TTagsListItem } from "@/components/controllers";

interface FeelingsCardProps {
  feelings?: TTagsListItem[];
  selectedFeelings: string[];
  toggleFeeling: (id: string) => void;
  loading: boolean;
  className?: string;
}

export const FeelingsCard: React.FC<FeelingsCardProps> = ({
  feelings,
  selectedFeelings,
  toggleFeeling,
  loading,
  className = "",
}) => (
  <Card
    className={className}
    title="What do you feel in your body?"
    loading={loading}
  >
    {feelings && (
      <TagsList
        data={feelings}
        onToggle={toggleFeeling}
        selected={selectedFeelings}
      />
    )}
  </Card>
);
