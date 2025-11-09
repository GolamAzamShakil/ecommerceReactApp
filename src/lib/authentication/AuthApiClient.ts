import { createApiClient } from "../api/ApiClient";

// Base URL resolution helper
const getBaseUrl = (): string => {
  if (typeof window !== 'undefined') {
    // Client-side
    return process.env.NEXT_PUBLIC_BASE_URL || 
           process.env.VITE_BASE_URL || 
           'http://localhost:3000';
  } else {
    // Server-side
    return process.env.BASE_URL || 
           process.env.NEXT_PUBLIC_BASE_URL || 
           'http://localhost:3000';
  }
};

const getExternalApiUrl = (): string => {
  if (typeof window !== 'undefined') {
    // Client-side
    return process.env.NEXT_PUBLIC_EXTERNAL_API_URL || 
           process.env.VITE_EXTERNAL_API_URL || 
           'http://localhost:4000';
  } else {
    // Server-side
    return process.env.EXTERNAL_API_URL || 
           process.env.NEXT_PUBLIC_EXTERNAL_API_URL || 
           'http://localhost:4000';
  }
};

// Dedicated API client for better-auth (HTTP-only cookies)
export const betterAuthApiClient = createApiClient({
  useAuth: false, // better-auth uses HTTP-only cookies
  baseURL: getBaseUrl(),
});

betterAuthApiClient.defaults.withCredentials = true;

// Dedicated API client for external JWT-based backend
export const jwtAuthApiClient = createApiClient({
  useAuth: true, // JWT requires Authorization header
  baseURL: getExternalApiUrl(),
  getAuthToken: () => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('jwt_auth_token');
    }
    return null;
  },
  onUnauthorized: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('jwt_auth_token');
      localStorage.removeItem('jwt_refresh_token');
      // Trigger auth context update
      window.dispatchEvent(new Event('jwt-expired'));
    }
  },
});

// Helper to set JWT tokens
export const setJwtTokens = (accessToken: string, refreshToken?: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('jwt_auth_token', accessToken);
    if (refreshToken) {
      localStorage.setItem('jwt_refresh_token', refreshToken);
    }
  }
};

// Helper to clear JWT tokens
export const clearJwtTokens = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('jwt_auth_token');
    localStorage.removeItem('jwt_refresh_token');
  }
};

// Helper to get JWT tokens
export const getJwtTokens = () => {
  if (typeof window !== 'undefined') {
    return {
      accessToken: localStorage.getItem('jwt_auth_token'),
      refreshToken: localStorage.getItem('jwt_refresh_token'),
    };
  }
  return { accessToken: null, refreshToken: null };
};

// JWT refresh token handler
export const refreshJwtToken = async (): Promise<boolean> => {
  const { refreshToken } = getJwtTokens();
  
  if (!refreshToken) return false;

  try {
    const response = await createApiClient({
      useAuth: false,
      baseURL: getExternalApiUrl(),
    }).post('/auth/refresh', { refreshToken });

    if (response.data.success && response.data.accessToken) {
      setJwtTokens(response.data.accessToken, response.data.refreshToken);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(error)
    clearJwtTokens();
    return false;
  }
};

// Add token refresh interceptor to JWT client
jwtAuthApiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If 401 and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshed = await refreshJwtToken();
      
      if (refreshed) {
        // Retry original request with new token
        const { accessToken } = getJwtTokens();
        if (accessToken) {
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return jwtAuthApiClient(originalRequest);
        }
      }
    }

    return Promise.reject(error);
  }
);