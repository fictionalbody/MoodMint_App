import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { useGlobalStyles } from "@/global.styles";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      gcTime: Infinity,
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
