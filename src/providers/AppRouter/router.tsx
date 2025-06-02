import {
  AssessmentPage,
  AssessmentsPage,
  EmailConfirmationPage,
  LoginPage,
  OnboardingPage,
  PredictionPage,
  ProfilePage,
  ProgressPage,
  SignupPage,
  TodayPage,
} from "@/pages";
import { InternalLayout, RootLayout } from "@/components";
import {
  Navigate,
  createBrowserRouter,
  createMemoryRouter,
} from "react-router-dom";

import { APP_URLS } from "@/configs";
import { PrivateRouter } from "./PrivateRouter";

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
        path: APP_URLS.prediction,
        element: <PredictionPage />,
      },
      {
        path: APP_URLS.onboarding,
        element: <OnboardingPage />,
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
          // {
          //   path: APP_URLS.thoughts,
          //   element: (
          //     <PrivateRouter>
          //       <ThoughtsPage />
          //     </PrivateRouter>
          //   ),
          // },
          {
            path: APP_URLS.profile,
            element: (
              <PrivateRouter>
                <ProfilePage />
              </PrivateRouter>
            ),
          },
          {
            path: APP_URLS.assessments,
            element: (
              <PrivateRouter>
                <AssessmentsPage />
              </PrivateRouter>
            ),
          },
          {
            path: APP_URLS.assessment,
            element: (
              <PrivateRouter>
                <AssessmentPage />
              </PrivateRouter>
            ),
          },
          {
            path: APP_URLS.progress,
            element: (
              <PrivateRouter>
                <ProgressPage />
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
