import PullToRefresh from "pulltorefreshjs";
import ReactGA from "react-ga4";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { useEffect } from "react";

export const AppRouterProvider: React.FC = () => {
  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: location.pathname });
  }, [location]);
  useEffect(() => {
    PullToRefresh.init({
      mainElement: "body",
      onRefresh() {
        window.location.reload();
      },
      instructionsPullToRefresh: "Pull down to refresh",
      instructionsReleaseToRefresh: "Release to refresh",
      instructionsRefreshing: "Refreshing...",
    });
    return () => {
      PullToRefresh.destroyAll();
    };
  }, []);
  return <RouterProvider router={router} />;
};
