import "reset-css";
import "./global.css";

import {
  AntDThemeProvider,
  AppQueryProvider,
  AppRouterProvider,
  AppThemeProvider,
} from "./providers";

import React from "react";
import ReactDOM from "react-dom/client";
import ReactGA from "react-ga4";
import ReactPullToRefresh from "react-pull-to-refresh";
import dayjs from "dayjs";

ReactGA.initialize(import.meta.env.VITE_G_ANALITICS);
dayjs.locale();
const handleRefresh = async () => {
  window.location.reload();
};
ReactDOM.createRoot(document.getElementById("root")!).render(
  // <ServiceWorkerProvider>
  <React.StrictMode>
    <ReactPullToRefresh onRefresh={handleRefresh}>
      <AntDThemeProvider>
        <AppThemeProvider>
          <AppQueryProvider>
            <AppRouterProvider />
          </AppQueryProvider>
        </AppThemeProvider>
      </AntDThemeProvider>
    </ReactPullToRefresh>
  </React.StrictMode>
  // </ServiceWorkerProvider>
);
// ReactDOM.hydrateRoot(
//   document.getElementById('root') as HTMLElement,
//   <React.StrictMode>
//     <AntDThemeProvider>
//       <AppThemeProvider>
//         <AppRouterProvider />
//       </AppThemeProvider>
//     </AntDThemeProvider>
//   </React.StrictMode>
// );
