// import ReactGA from "react-ga4";

import * as amplitude from "@amplitude/analytics-browser";

import { RouterProvider } from "react-router-dom";
import { router } from "./router";

const AMPLITUDE_ENABLED = import.meta.env.VITE_AMPLITUDE_ENABLED === "true";
const AMPLITUDE_API_KEY = import.meta.env.VITE_AMPLITUDE_API_KEY;
console.log(AMPLITUDE_ENABLED, AMPLITUDE_API_KEY);
if (AMPLITUDE_ENABLED && AMPLITUDE_API_KEY) {
  amplitude.init(AMPLITUDE_API_KEY, {
    defaultTracking: true,
  });
}

export const AppRouterProvider: React.FC = () => {
  return <RouterProvider router={router} />;
};
