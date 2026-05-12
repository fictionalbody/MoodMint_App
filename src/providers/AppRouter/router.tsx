import { InternalLayout, RootLayout } from "@/components";
import {
  Navigate,
  createBrowserRouter,
  createMemoryRouter,
} from "react-router-dom";

import { APP_URLS } from "@/configs";
import { PrivateRouter } from "./PrivateRouter";
import { SubscriptionRouter } from "./SubscriptionRouter";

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
        lazy: () =>
          import("@/pages/login").then((m) => ({ Component: m.LoginPage })),
      },
      {
        path: APP_URLS.signup,
        lazy: () =>
          import("@/pages/signup").then((m) => ({ Component: m.SignupPage })),
      },
      {
        path: APP_URLS.confirmation,
        lazy: () =>
          import("@/pages/email-confirmation").then((m) => ({
            Component: m.EmailConfirmationPage,
          })),
      },
      {
        path: APP_URLS.prediction,
        lazy: () =>
          import("@/pages/prediction").then((m) => ({
            Component: m.PredictionPage,
          })),
      },
      {
        path: APP_URLS.onboarding,
        lazy: () =>
          import("@/pages/onboarding").then((m) => ({
            Component: m.OnboardingPage,
          })),
      },
      {
        path: APP_URLS.terms,
        lazy: () =>
          import("@/pages/terms").then((m) => ({
            Component: m.TermsPage,
          })),
      },
      {
        path: APP_URLS.privacy,
        lazy: () =>
          import("@/pages/privacy").then((m) => ({
            Component: m.PrivacyPage,
          })),
      },
      {
        path: "/",
        element: <InternalLayout />,
        children: [
          {
            path: APP_URLS.today,
            lazy: () =>
              import("@/pages/today").then((m) => ({
                Component: () => (
                  <PrivateRouter>
                    <SubscriptionRouter>
                      <m.TodayPage />
                    </SubscriptionRouter>
                  </PrivateRouter>
                ),
              })),
          },
          {
            path: APP_URLS.profile,
            lazy: () =>
              import("@/pages/profile").then((m) => ({
                Component: () => (
                  <PrivateRouter>{<m.ProfilePage />}</PrivateRouter>
                ),
              })),
          },
          {
            path: APP_URLS.assessments,
            lazy: () =>
              import("@/pages/assessments").then((m) => ({
                Component: () => (
                  <PrivateRouter>
                    <SubscriptionRouter>
                      <m.AssessmentsPage />
                    </SubscriptionRouter>
                  </PrivateRouter>
                ),
              })),
          },
          {
            path: APP_URLS.assessment,
            lazy: () =>
              import("@/pages/assessments").then((m) => ({
                Component: () => (
                  <PrivateRouter>
                    <SubscriptionRouter>
                      <m.AssessmentPage />
                    </SubscriptionRouter>
                  </PrivateRouter>
                ),
              })),
          },
          {
            path: APP_URLS.progress,
            lazy: () =>
              import("@/pages/progress").then((m) => ({
                Component: () => (
                  <PrivateRouter>
                    <SubscriptionRouter>
                      <m.ProgressPage />
                    </SubscriptionRouter>
                  </PrivateRouter>
                ),
              })),
          },
        ],
      },
    ],
  },
];

export const router = isServer
  ? createMemoryRouter(config)
  : createBrowserRouter(config);
