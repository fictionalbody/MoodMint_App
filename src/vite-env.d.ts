/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/react" />
import { GlobalToken } from "antd";
import "antd/es/theme/interface/alias";

declare module "virtual:pwa-register/react" {
  import { Dispatch, SetStateAction } from "react";

  export interface RegisterSWOptions {
    immediate?: boolean;
    onNeedRefresh?: () => void;
    onOfflineReady?: () => void;
    onRegistered?: (
      registration: ServiceWorkerRegistration | undefined
    ) => void;
    onRegisterError?: (error: any) => void;
  }

  export function useRegisterSW(options?: RegisterSWOptions): {
    needRefresh: boolean;
    offlineReady: boolean;
    updateServiceWorker: (reloadPage?: boolean) => Promise<void>;
  };
}

declare module "antd/es/theme/interface/alias" {
  interface AliasToken {
    colorAccent: string;
    colorSecondary: string;
    colorSecondaryText: string;
    colorContainer: string;
    colorMood1: string;
    colorMood2: string;
    colorMood3: string;
    colorMood4: string;
    colorMood5: string;
  }
}

declare global {
  type CustomIconComponentProps = GetProps<typeof Icon>;
  namespace Jss {
    export interface Theme extends GlobalToken {}
  }
}

declare module "@tanstack/react-query" {
  interface Register {
    defaultError: AxiosError;
  }
}

export {};
