import { Navigate } from 'react-router-dom';
import { APP_URLS } from '@/configs';
import { tokenUtils } from '@/utils';

export const PrivateRouter: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const isAuthenticated = tokenUtils.isAuthenticated();

  if (isAuthenticated) {
    return children;
  }

  return <Navigate to={APP_URLS.login} replace />;
};
