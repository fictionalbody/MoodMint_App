import { useNavigate, useSearchParams } from "react-router-dom";

import { APP_URLS } from "@/configs";
import { CardHeadLogo } from "@/components";
import { authMutations } from "@/core/shared/auth";
import { useEffect } from "react";
import { useStyles } from "./email-confirmation.page.styles";

export const EmailConfirmationPage: React.FC = () => {
  const navigate = useNavigate();
  const classes = useStyles();
  const [searchParams] = useSearchParams();
  const { data, isPending, mutate } = authMutations.useEmailConfirmMutation();

  useEffect(() => {
    if (!data) return;
    return navigate(APP_URLS.today);
  }, [data]);

  useEffect(() => {
    const validateEmailToken = async () => {
      const token = searchParams.get("token");

      if (!token) return navigate(APP_URLS.login);

      mutate(token);
    };

    searchParams && validateEmailToken();
  }, [searchParams]);

  return (
    <div className={classes.root}>
      <CardHeadLogo style={{ width: 400 }}>
        {isPending && "Loading..."}
      </CardHeadLogo>
    </div>
  );
};
