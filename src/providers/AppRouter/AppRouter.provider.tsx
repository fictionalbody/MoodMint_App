import ReactGA from "react-ga4";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { useEffect } from "react";
import { useGlobalStyles } from "@/global.styles";

export const AppRouterProvider: React.FC = () => {
  useGlobalStyles();
  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: location.pathname });
  }, [location]);
  return <RouterProvider router={router} />;
};
