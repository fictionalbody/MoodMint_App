import { CardHeadLogo } from "@/components";
import { SignupForm } from "./signup-form";
import { SuccessSignup } from "./success-signup";
import { useState } from "react";
import { useStyles } from "./signup.page.styles";

export const SignupPage: React.FC = () => {
  const classes = useStyles();

  const [signupEmail, setSignupEmail] = useState<null | string>(null);

  const cbSubmitSignupForm = (email: string) => {
    setSignupEmail(email);
  };

  return (
    <div className={classes.root}>
      <CardHeadLogo className={classes.card}>
        {!signupEmail && <SignupForm cbSubmit={cbSubmitSignupForm} />}
        {signupEmail && <SuccessSignup email={signupEmail} />}
      </CardHeadLogo>
    </div>
  );
};
