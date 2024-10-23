import { CardHeadLogo } from '@/components';
import { LoginForm } from './LoginForm';
import { useStyles } from './LoginPage.styles';

export const LoginPage: React.FC = () => {
  // const { data, loading, error } = useGetDataQuery();
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <CardHeadLogo style={{ width: 360 }}>
        <LoginForm />
      </CardHeadLogo>
    </div>
  );
};
