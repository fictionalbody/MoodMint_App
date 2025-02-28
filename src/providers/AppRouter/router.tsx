import { InternalLayout, RootLayout } from "@/components";
import { LoginPage, SignupPage, TodayPage } from "@/pages";
import {
  Navigate,
  createBrowserRouter,
  createMemoryRouter,
} from "react-router-dom";

import { APP_URLS } from "@/configs";
import { EmailConfirmationPage } from "@/pages/EmailConfirmationPage";
import { PrivateRouter } from "./PrivateRouter";
import { ThoughtsPage } from "@/pages/ThoughtsPage";

const isServer = typeof window === "undefined";

const config = [
  {
    path: APP_URLS.index,
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Navigate to={APP_URLS.today} replace />,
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
        path: "/",
        element: <InternalLayout />,
        children: [
          {
            path: APP_URLS.today,
            element: (
              <PrivateRouter>
                <TodayPage />
              </PrivateRouter>
            ),
          },
          {
            path: APP_URLS.thoughts,
            element: (
              <PrivateRouter>
                <ThoughtsPage />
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
