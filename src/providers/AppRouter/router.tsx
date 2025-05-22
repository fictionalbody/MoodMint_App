import {
  AssessmentPage,
  AssessmentsPage,
  EmailConfirmationPage,
  LoginPage,
  PredictionPage,
  ProfilePage,
  SignupPage,
  TodayPage,
} from "@/pages";
import { InternalLayout, RootLayout } from "@/components";
import {
  Link,
  Navigate,
  createBrowserRouter,
  createMemoryRouter,
} from "react-router-dom";

import { APP_URLS } from "@/configs";
import { PrivateRouter } from "./PrivateRouter";
import { Button, Result } from "antd";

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
            path: APP_URLS.calendar,
            element: (
              <PrivateRouter>
                <div
                  style={{
                    height: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Result
                    icon={false}
                    title="Page Under Construction"
                    subTitle="This page is currently under development and will be available soon."
                    extra={
                      <Link to={APP_URLS.today}>
                        <Button type="primary">Back to Home</Button>
                      </Link>
                    }
                  />
                </div>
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
