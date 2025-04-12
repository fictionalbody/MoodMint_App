import { Navigate, useLocation } from "react-router-dom";

import { APP_URLS } from "@/configs";
import { tokenUtils } from "@/utils";

export const PrivateRouter: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const queryToken = query.get("token");
  queryToken && console.log(tokenUtils.decodeToken(queryToken));
  if (
    queryToken &&
    tokenUtils.decodeToken(queryToken) &&
    !tokenUtils.isAuthenticated()
  ) {
    tokenUtils.login(queryToken);
    const cleanUrl = location.pathname;
    window.history.replaceState({}, "", cleanUrl);
  }

  const isAuthenticated = tokenUtils.isAuthenticated();

  return isAuthenticated ? (
    <>{children}</>
  ) : (
    <Navigate to={APP_URLS.login} replace />
  );
};
