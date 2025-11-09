import { getJwtTokens } from "@/lib/authentication/AuthApiClient";
import { signInAsGuest, signInWithBetterAuth, signInWithJwt, signOut as authSignOut, signUpWithJwt, verifyBetterAuthSession, verifyJwtSession } from "@/lib/authentication/BetterAuthService";
import type { AuthError, AuthMode, AuthSessionData } from "@/types/AuthType";
import { createContext, useCallback, useEffect, useState } from "react";

export interface AuthContextType {
  session: AuthSessionData | null;
  isLoading: boolean;
  error: AuthError | null;
  authMode: AuthMode | null;
  
  // Sign in methods
  signInWithEmail: (email: string, password: string, useJwt?: boolean) => Promise<void>;
  signInAsGuest: () => Promise<void>;
  signUpWithEmail: (email: string, password: string, name: string) => Promise<void>;
  
  // Sign out
  signOut: () => Promise<void>;
  
  // Utilities
  refreshSession: () => Promise<void>;
  isAuthenticated: boolean;
  isGuest: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<AuthSessionData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<AuthError | null>(null);

  // Verify and restore session on mount
  const verifySession = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Check JWT first (if tokens exist)
      const { accessToken } = getJwtTokens();

      if (accessToken) {
        const jwtSession = await verifyJwtSession();
        if (jwtSession) {
          setSession(jwtSession);
          setIsLoading(false);
          return;
        }
      }

      // Check better-auth session
      const betterAuthSession = await verifyBetterAuthSession();
      if (betterAuthSession) {
        setSession(betterAuthSession);
      } else {
        setSession(null);
      }
    } catch (err) {
      console.error("Session verification error:", err);
      setSession(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    verifySession();

    // Listen for JWT expiration events
    const handleJwtExpired = () => {
      setSession(null);
      setError({ authErrorMessage: 'Session expired', authErrorStatus: 401 });
    };

    window.addEventListener('jwt-expired', handleJwtExpired);
    return () => window.removeEventListener('jwt-expired', handleJwtExpired);
  }, [verifySession]);

  // Sign in with email/password
  const signInWithEmail = useCallback(
    async (email: string, password: string, useJwt = true) => {
      setIsLoading(true);
      setError(null);

      try {
        const result = useJwt
          ? await signInWithJwt(email, password)
          : await signInWithBetterAuth(email, password);

        if (result.authResultError) {
          setError(result.authResultError);
          setSession(null);
        } else {
          setSession(result.authResultData);
        }
      } catch (err) {
        console.error(err);
        setError({
          authErrorMessage: "An unexpected error occurred",
          authErrorStatus: 500,
        });
        setSession(null);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Sign in as guest
  const signInAsGuestHandler = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await signInAsGuest();

      if (result.authResultError) {
        setError(result.authResultError);
        setSession(null);
      } else {
        setSession(result.authResultData);
      }
    } catch (err) {
      console.error(err);
      setError({
        authErrorMessage: "An unexpected error occurred",
        authErrorStatus: 500,
      });
      setSession(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Sign up with email/password (JWT only)
  const signUpWithEmail = useCallback(
    async (email: string, password: string, name: string) => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await signUpWithJwt(email, password, name);

        if (result.authResultError) {
          setError(result.authResultError);
          setSession(null);
        } else {
          setSession(result.authResultData);
        }
      } catch (err) {
        //void(err)
        console.error(err);
        setError({
          authErrorMessage: "An unexpected error occurred",
          authErrorStatus: 500,
        });
        setSession(null);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Sign out
  const signOut = useCallback(async () => {
    if (!session?.authMode) return;

    setIsLoading(true);
    try {
      await authSignOut(session.authMode);
      setSession(null);
      setError(null);
    } catch (err) {
      console.error("Sign out error:", err);
      // Clear session anyway
      setSession(null);
    } finally {
      setIsLoading(false);
    }
  }, [session?.authMode]);

  // Refresh session
  const refreshSession = useCallback(async () => {
    await verifySession();
  }, [verifySession]);

  const value: AuthContextType = {
    session,
    isLoading,
    error,
    authMode: session?.authMode ?? null,
    signInWithEmail,
    signInAsGuest: signInAsGuestHandler,
    signUpWithEmail,
    signOut,
    refreshSession,
    isAuthenticated: !!session && session.authMode !== 'guest',
    isGuest: session?.authMode === 'guest',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;


/* interface AuthContextType {
  session: AuthSessionData | null;
  isLoading: boolean;
  error: AuthError | null;
  authMode: AuthMode | null;
  
  // Sign in methods
  signInWithEmail: (email: string, password: string, useJwt?: boolean) => Promise<void>;
  signInAsGuest: () => Promise<void>;
  signUpWithEmail: (email: string, password: string, name: string) => Promise<void>;
  
  // Sign out
  signOut: () => Promise<void>;
  
  // Utilities
  refreshSession: () => Promise<void>;
  isAuthenticated: boolean;
  isGuest: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<AuthSessionData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<AuthError | null>(null);

  // Verify and restore session on mount
  const verifySession = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Check JWT first (if tokens exist)
      const { accessToken } = getJwtTokens();
      
      if (accessToken) {
        const jwtSession = await verifyJwtSession();
        if (jwtSession) {
          setSession(jwtSession);
          setIsLoading(false);
          return;
        }
      }

      // Check better-auth session
      const betterAuthSession = await verifyBetterAuthSession();
      if (betterAuthSession) {
        setSession(betterAuthSession);
      } else {
        setSession(null);
      }
    } catch (err) {
      console.error('Session verification error:', err);
      setSession(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    verifySession();

    // Listen for JWT expiration events
    const handleJwtExpired = () => {
      setSession(null);
      setError({ authErrorMessage: 'Session expired', authErrorStatus: 401 });
    };

    window.addEventListener('jwt-expired', handleJwtExpired);
    return () => window.removeEventListener('jwt-expired', handleJwtExpired);
  }, [verifySession]);

  // Sign in with email/password
  const signInWithEmail = useCallback(
    async (email: string, password: string, useJwt = true) => {
      setIsLoading(true);
      setError(null);

      try {
        const result = useJwt
          ? await signInWithJwt(email, password)
          : await signInWithBetterAuth(email, password);

        if (result.authResultError) {
          setError(result.authResultError);
          setSession(null);
        } else {
          setSession(result.authResultData);
        }
      } catch (err) {
        setError({ authErrorMessage: 'An unexpected error occurred', authErrorStatus: 500 });
        setSession(null);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Sign in as guest
  const signInAsGuestHandler = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await signInAsGuest();

      if (result.authResultError) {
        setError(result.authResultError);
        setSession(null);
      } else {
        setSession(result.authResultData);
      }
    } catch (err) {
      setError({ authErrorMessage: 'An unexpected error occurred', authErrorStatus: 500 });
      setSession(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Sign up with email/password (JWT only)
  const signUpWithEmail = useCallback(
    async (email: string, password: string, name: string) => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await signUpWithJwt(email, password, name);

        if (result.authResultError) {
          setError(result.authResultError);
          setSession(null);
        } else {
          setSession(result.authResultData);
        }
      } catch (err) {
        setError({ authErrorMessage: 'An unexpected error occurred', authErrorStatus: 500 });
        setSession(null);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Sign out
  const signOut = useCallback(async () => {
    if (!session?.authMode) return;

    setIsLoading(true);
    try {
      await authSignOut(session.authMode);
      setSession(null);
      setError(null);
    } catch (err) {
      console.error('Sign out error:', err);
      // Clear session anyway
      setSession(null);
    } finally {
      setIsLoading(false);
    }
  }, [session?.authMode]);

  // Refresh session
  const refreshSession = useCallback(async () => {
    await verifySession();
  }, [verifySession]);

  const value: AuthContextType = {
    session,
    isLoading,
    error,
    authMode: session?.authMode ?? null,
    signInWithEmail,
    signInAsGuest: signInAsGuestHandler,
    signUpWithEmail,
    signOut,
    refreshSession,
    isAuthenticated: !!session && session.authMode !== 'guest',
    isGuest: session?.authMode === 'guest',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}; */