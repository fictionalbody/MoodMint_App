import { CardHeadLogo } from '@/components';
import { SignupForm } from './SignupForm';
import { SuccessSignup } from './SuccessSignup';
import { User } from '@/__generated__/graphql';
import { useState } from 'react';
import { useStyles } from './SignupPage.styles';

export const SignupPage: React.FC = () => {
  const classes = useStyles();

  const [signupEmail, setSignupEmail] = useState<null | string>(null);

  const cbSubmitSignupForm = (user: User) => {
    setSignupEmail(user.email);
  };

  return (
    <div className={classes.root}>
      <CardHeadLogo style={{ width: 500 }}>
        {!signupEmail && <SignupForm cbSubmit={cbSubmitSignupForm} />}
        {signupEmail && <SuccessSignup email={signupEmail} />}
      </CardHeadLogo>
    </div>
  );
};
