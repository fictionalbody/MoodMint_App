import { DashboardPage, LoginPage, SignupPage } from '@/pages';
import { InternalLayout, RootLayout } from '@/components';
import {
  Navigate,
  createBrowserRouter,
  createMemoryRouter,
} from 'react-router-dom';

import { APP_URLS } from '@/configs';
import { EmailConfirmationPage } from '@/pages/EmailConfirmationPage';
import { PrivateRouter } from './PrivateRouter';

const isServer = typeof window === 'undefined';

const config = [
  {
    path: APP_URLS.index,
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Navigate to={APP_URLS.dashboard} replace />,
      },
      {
        path: APP_URLS.login,
        element: <LoginPage />,
      },
      {
        path: APP_URLS.signup,
        element: <SignupPage />,
      },
      {
        path: APP_URLS.confirmation,
        element: <EmailConfirmationPage />,
      },
      {
        path: APP_URLS.dashboard,
        element: <InternalLayout />,
        children: [
          {
            index: true,
            element: (
              <PrivateRouter>
                <DashboardPage />
              </PrivateRouter>
            ),
          },
        ],
      },
    ],
  },
];

export const router = isServer
  ? createMemoryRouter(config)
  : createBrowserRouter(config);
