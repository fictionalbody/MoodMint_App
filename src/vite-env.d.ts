/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/react" />
import "graphql";
import { GlobalToken } from "antd";

// filepath: c:\Users\front\OneDrive\Desktop\proj\MoodMint\vite-env.d.ts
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

declare global {
  namespace Jss {
    export interface Theme extends GlobalToken {
      boxShadowPrimary: string;
    }
  }
}

declare module "graphql" {
  interface GraphQLErrorExtensions {
    code?: string; // Add other fields if needed
  }

  interface GraphQLError {
    extensions?: GraphQLErrorExtensions;
  }
}

declare module "@tanstack/react-query" {
  interface Register {
    defaultError: AxiosError;
  }
}

export {};
