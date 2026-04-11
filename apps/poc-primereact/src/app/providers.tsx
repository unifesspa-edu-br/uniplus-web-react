import { type ReactNode } from 'react';
import { PrimeReactProvider } from 'primereact/api';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { govbrPassThrough } from '../theme/govbr-passthrough';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 2,
    },
  },
});

interface ProvidersProps {
  readonly children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <PrimeReactProvider value={{ unstyled: true, pt: govbrPassThrough }}>
        {children}
      </PrimeReactProvider>
    </QueryClientProvider>
  );
}
