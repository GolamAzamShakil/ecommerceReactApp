import axios, { AxiosError, type AxiosInstance } from 'axios';

// ApiClient.ts

// Global API base URL storage
let apiBaseUrl: string | null = null;
let externalApiUrl: string | null = null;
let isInitialized = false;

export const initializeApiClient = async (): Promise<void> => {
  if (isInitialized) {
    console.log('API client already initialized');
    return;
  }

  try {
    if (typeof window === 'undefined') {
      // Server-side: use environment variables directly
      apiBaseUrl = process.env.BASE_URL || 
                   process.env.NEXT_PUBLIC_BASE_URL || 
                   'http://localhost:3000';
      
      externalApiUrl = process.env.EXTERNAL_API_URL || 
                       process.env.NEXT_PUBLIC_EXTERNAL_API_URL || 
                       'http://localhost:4000';
    } else {
      // Client-side: use public environment variables
      apiBaseUrl = process.env.NEXT_PUBLIC_BASE_URL || 
                   process.env.VITE_BASE_URL || 
                   import.meta?.env?.VITE_BASE_URL ||
                   'http://localhost:3000';
      
      externalApiUrl = process.env.NEXT_PUBLIC_EXTERNAL_API_URL || 
                       process.env.VITE_EXTERNAL_API_URL || 
                       import.meta?.env?.VITE_EXTERNAL_API_URL ||
                       'http://localhost:4000';
    }

    isInitialized = true;

    console.log('✅ API Client initialized:', {
      // apiBaseUrl,
      // externalApiUrl,
      environment: process.env.NODE_ENV,
      isServer: typeof window === 'undefined',
    });
  } catch (error) {
    console.error('❌ Failed to initialize API client:', error);
    throw error;
  }
};

export const getApiBaseUrl = (): string => {
  if (!isInitialized) {
    console.warn('⚠️ API client not initialized, using fallback URL');
    return process.env.NEXT_PUBLIC_BASE_URL || 
           process.env.VITE_BASE_URL || 
           'http://localhost:3000';
  }
  return apiBaseUrl!;
};

export const getExternalApiUrl = (): string => {
  if (!isInitialized) {
    console.warn('⚠️ API client not initialized, using fallback URL');
    return process.env.NEXT_PUBLIC_EXTERNAL_API_URL || 
           process.env.VITE_EXTERNAL_API_URL || 
           'http://localhost:4000';
  }
  return externalApiUrl!;
};


export const isApiClientInitialized = (): boolean => isInitialized;

interface ApiClientConfig {
  useAuth?: boolean; // Enable/disable auth globally
  onUnauthorized?: () => void; // Custom handler for 401 errors
  getAuthToken?: () => string | null; // Custom token getter
  baseURL?: string; // Allow manual base URL override
}

const defaultConfig: ApiClientConfig = {
  useAuth: false,
  onUnauthorized: undefined,
  getAuthToken: undefined,
  baseURL: undefined,
};

export const createApiClient = (config: ApiClientConfig = defaultConfig): AxiosInstance => {
  const mergedConfig = { ...defaultConfig, ...config };

  let finalBaseURL = mergedConfig.baseURL;
  
  // If no baseURL provided, use initialized URLs or fallback
  if (!finalBaseURL) {
    if (typeof window !== 'undefined') {
      finalBaseURL = apiBaseUrl || 
                     process.env.NEXT_PUBLIC_BASE_URL || 
                     process.env.VITE_BASE_URL ||
                     'http://localhost:3000';
    } else {
      // Server-side
      finalBaseURL = apiBaseUrl || 
                     process.env.BASE_URL || 
                     process.env.NEXT_PUBLIC_BASE_URL ||
                     'http://localhost:3000';
    }
  }

  const client = axios.create({
    baseURL: finalBaseURL,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Request interceptor - only adds auth if configured
  client.interceptors.request.use(
    (config) => {
      // Only attempt to add auth token if useAuth is enabled
      if (mergedConfig.useAuth) {
        let token: string | null = null;

        // Use custom token getter if provided
        if (mergedConfig.getAuthToken) {
          token = mergedConfig.getAuthToken();
        } else if (typeof window !== 'undefined') {
          // Default: try localStorage
          token = localStorage.getItem('authToken');
        }

        // Add Authorization header only if token exists
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }

      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response interceptor - handles errors gracefully
  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      // Only log in development
      if (process.env.NODE_ENV === 'development') {
        console.error('API Error:', {
          url: error.config?.url,
          method: error.config?.method,
          status: error.response?.status,
          data: error.response?.data,
        });
      }

      // Only handle 401 if auth is enabled
      if (mergedConfig.useAuth && error.response?.status === 401) {
        // Use custom unauthorized handler if provided
        if (mergedConfig.onUnauthorized) {
          mergedConfig.onUnauthorized();
        } else if (typeof window !== 'undefined') {
          // Default behavior: clear token and redirect
          localStorage.removeItem('authToken');
          
          // Only redirect if not already on login page
          if (!window.location.pathname.includes('/signin')) {
            window.location.href = '/signin';
          }
        }
      }

      // Handle other common errors (only in development)
      if (process.env.NODE_ENV === 'development') {
        if (error.response?.status === 403) {
          console.error('Access forbidden:', error.response.data);
        } else if (error.response?.status === 404) {
          console.error('Resource not found:', error.config?.url);
        } else if (error.response?.status === 500) {
          console.error('Server error:', error.response.data);
        }
      }

      return Promise.reject(error);
    }
  );

  return client;
};

// Default client without auth (for public APIs)
export const apiClient = createApiClient({ useAuth: false });

// Authenticated client (create this when auth is needed)
export const authenticatedApiClient = createApiClient({ 
  useAuth: true,
  getAuthToken: () => {
    // Custom logic to get token (e.g., from cookies, session storage, etc.)
    if (typeof window !== 'undefined') {
      return localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    }
    return null;
  },
  onUnauthorized: () => {
    // Custom unauthorized handler
    console.log('Session expired, redirecting to login...');
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
      sessionStorage.removeItem('authToken');
      
      // Only redirect if not already on login page
      if (!window.location.pathname.includes('/signin')) {
        window.location.href = '/signin';
      }
    }
  }
});


/* // Request interceptor
  client.interceptors.request.use(
    (config) => {
      // Add auth token if available
      const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response interceptor
  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      if (error.response?.status === 401) {
        // Handle unauthorized access
        if (typeof window !== 'undefined') {
          localStorage.removeItem('authToken');
          window.location.href = '/login';
        }
      }
      return Promise.reject(error);
    }
  ); */