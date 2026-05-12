import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AxiosError } from "axios";

import { useGlobalStyles } from "@/global.styles";

const isRateLimited = (error: unknown) =>
  (error as AxiosError)?.response?.status === 429;

const isNetworkError = (error: unknown) =>
  (error as AxiosError)?.isAxiosError === true &&
  (error as AxiosError)?.response == null;

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      gcTime: Infinity,
      retry: (failureCount, error) => {
        if (isRateLimited(error)) return false;
        if (isNetworkError(error)) return false;
        return failureCount < 3;
      },
    },
    mutations: {
      retry: (failureCount, error) => {
        if (isRateLimited(error)) return false;
        if (isNetworkError(error)) return false;
        return failureCount < 3;
      },
    },
  },
});

const AppQueryProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  useGlobalStyles();
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

export default AppQueryProvider;
