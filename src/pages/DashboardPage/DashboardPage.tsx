import { Typography } from 'antd';
import { WeekMood } from './WeekMood/WeekMood';
import { tokenUtils } from '@/utils';

// import { useStyles } from './DashboardPage.styles';
const { Paragraph } = Typography;
export const DashboardPage: React.FC = () => {
  const user = tokenUtils.getUser();
  // const classes = useStyles();
  if (!user) return null;
  return (
    <div>
      <Paragraph>Hi, {user.fullName.trim()}😸!</Paragraph>
      <WeekMood />
    </div>
  );
};
