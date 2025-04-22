import "reset-css";
import "dayjs/locale/uk";
import "./global.css";

import {
  AntDThemeProvider,
  AppQueryProvider,
  AppRouterProvider,
  AppThemeProvider,
  ServiceWorkerProvider,
} from "./providers";

import React from "react";
import ReactDOM from "react-dom/client";
import ReactGA from "react-ga4";
import dayjs from "dayjs";

ReactGA.initialize(import.meta.env.VITE_G_ANALITICS);
dayjs.locale("uk");

ReactDOM.createRoot(document.getElementById("root")!).render(
  <ServiceWorkerProvider>
    <React.StrictMode>
      <AppQueryProvider>
        <AntDThemeProvider>
          <AppThemeProvider>
            <AppRouterProvider />
          </AppThemeProvider>
        </AntDThemeProvider>
      </AppQueryProvider>
    </React.StrictMode>
  </ServiceWorkerProvider>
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
