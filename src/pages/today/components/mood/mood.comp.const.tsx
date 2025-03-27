import { FrownOutlined, MehOutlined, SmileOutlined } from '@ant-design/icons';

export const moodCounts = Array.from({ length: 10 }, (_, i) => ({
  label: i + 1,
  value: i + 1,
}));

export const MAX_RATE_MOOD = 10;

export const customIcons: Record<number, React.ReactNode> = {
  1: <FrownOutlined />,
  2: <FrownOutlined />,
  3: <MehOutlined />,
  4: <SmileOutlined />,
  5: <SmileOutlined />,
};
