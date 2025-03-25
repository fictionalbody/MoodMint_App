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
import dayjs from "dayjs";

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
