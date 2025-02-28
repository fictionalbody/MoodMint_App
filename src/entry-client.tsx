import "reset-css";

import {
  AntDThemeProvider,
  AppApolloProvider,
  AppRouterProvider,
  AppThemeProvider,
} from "./providers";

import React from "react";
import ReactDOM from "react-dom/client";
import dayjs from "dayjs";

import "dayjs/locale/uk";

const browserLocale = navigator.language;
dayjs.locale(browserLocale);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppApolloProvider>
      <AntDThemeProvider>
        <AppThemeProvider>
          <AppRouterProvider />
        </AppThemeProvider>
      </AntDThemeProvider>
    </AppApolloProvider>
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
