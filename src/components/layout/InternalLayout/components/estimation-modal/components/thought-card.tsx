import { Card, Input } from "antd";

interface ThoughtCardProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled: boolean;
  className?: string;
}

export const ThoughtCard: React.FC<ThoughtCardProps> = ({
  value,
  onChange,
  disabled,
  className = "",
}) => (
  <Card className={className} title="What’s on your mind?">
    <Input
      size="large"
      placeholder="please input"
      value={value}
      onChange={onChange}
      disabled={disabled}
    />
  </Card>
);
