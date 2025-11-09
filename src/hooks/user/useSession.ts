import { createApiClient } from "@/lib/api/ApiClient";
import type { AxiosError } from "axios";
import { useEffect, useState } from "react";


interface User {
  id: string;
  email: string;
  name: string;
  emailVerified: boolean;
  image: string | null;
}

interface Session {
  id: string;
  userId: string;
  expiresAt: Date;
  ipAddress?: string;
  userAgent?: string;
}

interface SessionData {
  user: User;
  session: Session;
}

interface UseSessionReturn {
  data: SessionData | null;
  isPending: boolean;
  error: Error | null;
}

const sessionApiClient = createApiClient({
  useAuth: false, // Using HTTP-only cookies
  baseURL: process.env.BASE_URL || process.env.NEXT_PUBLIC_BASE_URL || process.env.VITE_BASE_URL || import.meta.env.VITE_BASE_URL || 'http://localhost:3000',
});

// Configure to send cookies
sessionApiClient.defaults.withCredentials = true;

export function useSession(): UseSessionReturn {
  const [data, setData] = useState<SessionData | null>(null);
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const verifySession = async () => {
      try {
        const response = await sessionApiClient.get('/auth/verify');

        const result = response.data;

        if (result.success && result.user) {
          setData({
            user: {
              id: result.user.userId,
              email: result.user.userEmail,
              name: result.user.userName || '',
              emailVerified: false,
              image: null,
            },
            session: {
              id: `session_${Date.now()}`,
              userId: result.user.userId,
              expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            },
          });
        } else {
          setData(null);
        }
      } catch (err) {
        const axiosError = err as AxiosError;
        
        // Don't treat 401 as an error (just not authenticated)
        if (axiosError.response?.status === 401) {
          setData(null);
          setError(null);
        } else {
          setError(axiosError as Error);
          setData(null);
        }
      } finally {
        setIsPending(false);
      }
    };

    verifySession();
  }, []);

  return { data, isPending, error };
}