import ReactGA from "react-ga4";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { useEffect } from "react";

export const AppRouterProvider: React.FC = () => {
  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: location.pathname });
  }, [location]);
  return <RouterProvider router={router} />;
};
