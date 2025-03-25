import "reset-css";
import "dayjs/locale/uk";

import {
  AntDThemeProvider,
  AppQueryProvider,
  AppRouterProvider,
  AppThemeProvider,
} from "./providers";

import React from "react";
import ReactDOM from "react-dom/client";
import ReactGA from "react-ga4";
import dayjs from "dayjs";

ReactGA.initialize(import.meta.env.VITE_G_ANALITICS);

const browserLocale = navigator.language;
dayjs.locale(browserLocale);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppQueryProvider>
      <AntDThemeProvider>
        <AppThemeProvider>
          <AppRouterProvider />
        </AppThemeProvider>
      </AntDThemeProvider>
    </AppQueryProvider>
  </React.StrictMode>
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
