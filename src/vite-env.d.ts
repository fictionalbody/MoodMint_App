/// <reference types="vite/client" />
import 'graphql';
import { GlobalToken } from 'antd';

declare global {
  namespace Jss {
    export interface Theme extends GlobalToken {}
  }
}

declare module 'graphql' {
  interface GraphQLErrorExtensions {
    code?: string; // Add other fields if needed
  }

  interface GraphQLError {
    extensions?: GraphQLErrorExtensions;
  }
}

export {};
