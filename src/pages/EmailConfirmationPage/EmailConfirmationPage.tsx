import { useNavigate, useSearchParams } from 'react-router-dom';

import { APP_URLS } from '@/configs';
import { CardHeadLogo } from '@/components';
import { Typography } from 'antd';
import { tokenUtils } from '@/utils';
import { useEffect } from 'react';
import { useEmailConfirmationMutation } from '@/__generated__/graphql';
import { useStyles } from './EmailConfirmationPage.styles';

const { Paragraph } = Typography;

export const EmailConfirmationPage: React.FC = () => {
  const navigate = useNavigate();
  const classes = useStyles();
  const [searchParams] = useSearchParams();
  const [emailConfirm, { loading, error }] = useEmailConfirmationMutation();

  useEffect(() => {
    const validateEmailToken = async () => {
      const token = searchParams.get('token');

      if (!token) return navigate(APP_URLS.login);

      const response = await emailConfirm({
        variables: {
          token,
        },
      });

      if (!response.data?.emailConfirmation) return;

      const { accessToken, refreshToken } = response.data.emailConfirmation;
      tokenUtils.login(accessToken, refreshToken);
      return navigate(APP_URLS.dashboard);
    };

    searchParams && validateEmailToken();
  }, [searchParams]);

  return (
    <div className={classes.root}>
      <CardHeadLogo style={{ width: 400 }}>
        {loading && 'Loading...'}
        <Paragraph type="danger">{error?.message}</Paragraph>
      </CardHeadLogo>
    </div>
  );
};
