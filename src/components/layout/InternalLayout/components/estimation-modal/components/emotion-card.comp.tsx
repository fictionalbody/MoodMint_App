import { TTagsListItem, TagsList } from "@/components/controllers";

import { Card } from "antd";
import React from "react";

interface EmotionCardProps {
  emotions?: TTagsListItem[];
  selectedEmotions: string[];
  toggleEmotion: (id: string) => void;
  loading?: boolean;
  className?: string;
}

export const EmotionCard: React.FC<EmotionCardProps> = ({
  emotions,
  selectedEmotions,
  toggleEmotion,
  loading,
  className = "",
}) => (
  <Card
    className={className}
    title="How are you feeling inside?"
    loading={loading}
  >
    {emotions && (
      <TagsList
        data={emotions}
        onToggle={toggleEmotion}
        selected={selectedEmotions}
      />
    )}
  </Card>
);
