import type { AxiosError } from "axios";
import { betterAuthApiClient, clearJwtTokens, getJwtTokens, jwtAuthApiClient, setJwtTokens } from "./AuthApiClient";
import type { AuthMode, AuthResult, AuthSessionData } from "@/types/AuthType";


// BetterAuthService.ts
// JWT-based email/password sign in (external backend)
export const signInWithJwt = async (
  email: string,
  password: string
): Promise<AuthResult> => {
  try {
    const response = await jwtAuthApiClient.post('/auth/signin', {
      userEmail: email,
      userPassword: password,
      authMode: "bearer",
    });

    const data = response.data;

    if (!data.success) {
      return {
        authResultData: null,
        authResultError: {
          authErrorMessage: data.message || 'Sign in failed',
          authErrorStatus: response.status,
        },
      };
    }

    // Store JWT tokens
    setJwtTokens(data.accessToken, data.refreshToken);

    return {
      authResultData: {
        authUser: {
          userId: data.user.userId,
          userEmail: data.user.userEmail,
          userName: data.user.userName,
          userEmailVerified: false,
          userImage: null,
        },
        authSession: {
          sessionId: `jwt_session_${Date.now()}`,
          userId: data.user.userId,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
        authMode: 'jwt',
      },
      authResultError: null,
    };
  } catch (error) {
    const axiosError = error as AxiosError<{ message?: string }>;
    return {
      authResultData: null,
      authResultError: {
        authErrorMessage: axiosError.response?.data?.message ?? axiosError.message ?? 'Network error',
        authErrorStatus: axiosError.response?.status ?? 500,
      },
    };
  }
};

// JWT-based sign up (external backend)
export const signUpWithJwt = async (
  email: string,
  password: string,
  name: string
): Promise<AuthResult> => {
  try {
    const response = await jwtAuthApiClient.post('/auth/signup', {
      userName: name,
      userEmail: email,
      userPassword: password,
      confirmPassword: password,
    });

    const data = response.data;

    if (!data.success) {
      return {
        authResultData: null,
        authResultError: {
          authErrorMessage: data.message ?? 'Sign up failed',
          authErrorStatus: response.status,
        },
      };
    }

    // Store JWT tokens
    setJwtTokens(data.accessToken, data.refreshToken);

    return {
      authResultData: {
        authUser: {
          userId: data.user.userId,
          userEmail: data.user.userEmail,
          userName: data.user.userName,
          userEmailVerified: false,
          userImage: null,
        },
        authSession: {
          sessionId: `jwt_session_${Date.now()}`,
          userId: data.user.userId,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
        authMode: 'jwt',
      },
      authResultError: null,
    };
  } catch (error) {
    const axiosError = error as AxiosError<{ message?: string }>;
    return {
      authResultData: null,
      authResultError: {
        authErrorMessage: axiosError.response?.data?.message ?? axiosError.message ?? 'Network error',
        authErrorStatus: axiosError.response?.status ?? 500,
      },
    };
  }
};

// better-auth email/password sign in
export const signInWithBetterAuth = async (
  email: string,
  password: string
): Promise<AuthResult> => {
  try {
    const response = await betterAuthApiClient.post('/auth/signIn', {
      email,
      password,
    });

    return {
      authResultData: {
        authUser: response.data.user,
        authSession: response.data.session,
        authMode: 'better-auth',
      },
      authResultError: null,
    };
  } catch (error) {
    const axiosError = error as AxiosError<{ error?: string }>;
    return {
      authResultData: null,
      authResultError: {
        authErrorMessage: axiosError.response?.data?.error ?? 'Sign in failed',
        authErrorStatus: axiosError.response?.status ?? 500,
      },
    };
  }
};

// better-auth guest sign in with custom 2-hour duration
export const signInAsGuest = async (): Promise<AuthResult> => {
  try {
    const response = await betterAuthApiClient.post('/auth/signIn/guest');

    // Custom expiration for guests (2 hours)
    const guestExpiresAt = new Date(Date.now() + 2 * 60 * 60 * 1000);

    return {
      authResultData: {
        authUser: response.data.user,
        authSession: {
          ...response.data.session,
          expiresAt: guestExpiresAt, // Override with 2-hour expiration
        },
        authMode: 'guest',
      },
      authResultError: null,
    };
  } catch (error) {
    const axiosError = error as AxiosError<{ error?: string }>;
    return {
      authResultData: null,
      authResultError: {
        authErrorMessage: axiosError.response?.data?.error ?? 'Guest sign in failed',
        authErrorStatus: axiosError.response?.status ?? 500,
      },
    };
  }
};

export const signOut = async (authMode: AuthMode): Promise<void> => {
  try {
    if (authMode === 'jwt') {
      // Sign out from JWT backend
      await jwtAuthApiClient.post('/auth/signout');
      clearJwtTokens();
    } else {
      // Sign out from better-auth
      await betterAuthApiClient.post('/api/auth/signOut');
    }
  } catch (error) {
    console.error('Sign out error:', error);
    // Clean up anyway
    if (authMode === 'jwt') {
      clearJwtTokens();
    }
  }
};

export const verifySession = async (authMode?: 'jwt' | 'cookie'): Promise<AuthSessionData | null> => {
  try {
    let response;
    
    if (authMode === 'jwt' || !authMode) {
      const { accessToken } = getJwtTokens();
      if (accessToken) {
        response = await jwtAuthApiClient.get('/auth/verifySession');
        
        if (response.data.success) {
          return {
            authUser: response.data.user,
            authSession: {
              sessionId: response.data.session.sessionId,
              userId: response.data.session.userId,
              expiresAt: new Date(response.data.session.expiresAt),
            },
            authMode: response.data.authMode,
          };
        }
      }
    }
    
    if (authMode === 'cookie' || !authMode) {
      response = await betterAuthApiClient.get('/auth/verifySession');
      
      if (response.data.success) {
        return {
          authUser: response.data.user,
          authSession: {
            sessionId: response.data.session.sessionId,
            userId: response.data.session.userId,
            expiresAt: new Date(response.data.session.expiresAt),
          },
          authMode: response.data.authMode,
        };
      }
    }

    return null;
  } catch (error) {
    const axiosError = error as AxiosError;
    if (axiosError.response?.status === 401) {
      clearJwtTokens();
    }
    return null;
  }
};

export const verifyJwtSession = async (): Promise<AuthSessionData | null> => {
  return verifySession('jwt');
};

export const verifyBetterAuthSession = async (): Promise<AuthSessionData | null> => {
  return verifySession('cookie');
};