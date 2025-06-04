import * as amplitude from "@amplitude/analytics-browser";

import { LoadingOutlined } from "@ant-design/icons";
import { PWAUpdateAlert } from "@/components";
import { RouterProvider } from "react-router-dom";
import { Spin } from "antd";
import { generalHooks } from "@/core/shared/general";
import { router } from "./router";

const AMPLITUDE_ENABLED = import.meta.env.VITE_AMPLITUDE_ENABLED === "true";
const AMPLITUDE_API_KEY = import.meta.env.VITE_AMPLITUDE_API_KEY;

if (AMPLITUDE_ENABLED && AMPLITUDE_API_KEY) {
  amplitude.init(AMPLITUDE_API_KEY, {
    defaultTracking: true,
  });
}

const checkIntervalMs = 5 * 60 * 1000;

export const AppRouterProvider: React.FC = () => {
  const { needRefresh, updateServiceWorker, isUpdating, error } =
    generalHooks.usePWAUpdate(checkIntervalMs);
  return (
    <>
      <Spin
        spinning={isUpdating}
        indicator={<LoadingOutlined spin />}
        size="large"
        fullscreen
      />
      {needRefresh && updateServiceWorker && (
        <PWAUpdateAlert onUpdate={updateServiceWorker} error={error} />
      )}
      <RouterProvider router={router} />
    </>
  );
};
