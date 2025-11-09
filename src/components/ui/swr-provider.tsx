import type { SWRError } from "@/types/FetchingType";
import { SWRConfig } from "swr";

interface SWRProviderProps {
  children: React.ReactNode;
}

export const SWRProvider: React.FC<SWRProviderProps> = ({ children }) => {
  return (
    <SWRConfig
      value={{
        refreshInterval: 60000, // Refresh every 60 seconds for product data
        dedupingInterval: 5000,
        focusThrottleInterval: 5000,
        errorRetryCount: 3,
        errorRetryInterval: 3000,
        onError: (error: SWRError) => {
          console.error('SWR Error:', error);
          // Add global error handling (toasts, notifications, etc.)
        },
        onSuccess: (data, key) => {
          console.log('SWR Success:', { key, dataLength: Array.isArray(data) ? data.length : 'single item' });
        },
      }}
    >
      {children}
    </SWRConfig>
  );
};

/* export const SWRProvider: React.FC<SWRProviderProps> = ({ children }) => {
  return (
    <SWRConfig
      value={{
        refreshInterval: 30000,
        dedupingInterval: 5000,
        focusThrottleInterval: 5000,
        onError: (error: SWRError) => {
          console.error('SWR Error:', error);
          // You can add global error handling here
          // e.g., show toast notifications, redirect to login, etc.
        },
        onSuccess: (data, key) => {
          console.log('SWR Success:', { key, data });
        },
      }}
    >
      {children}
    </SWRConfig>
  );
}; */