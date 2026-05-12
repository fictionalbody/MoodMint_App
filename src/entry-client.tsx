import "reset-css";
import "./global.css";
import "./core/shared/pwa-install";

import {
  AntDThemeProvider,
  AppQueryProvider,
  AppRouterProvider,
  AppThemeProvider,
} from "./providers";

import React from "react";
import ReactDOM from "react-dom/client";
import dayjs from "dayjs";

dayjs.locale();
ReactDOM.createRoot(document.getElementById("root")!).render(
  // <ServiceWorkerProvider>
  <React.StrictMode>
    <AntDThemeProvider>
      <AppThemeProvider>
        <AppQueryProvider>
          <AppRouterProvider />
        </AppQueryProvider>
      </AppThemeProvider>
    </AntDThemeProvider>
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
