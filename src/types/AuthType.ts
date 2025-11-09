import type { UserApiResponse } from "./FetchingType";

export interface SignUpRequest {
  userName: string;
  userEmail: string;
  userPassword: string;
  confirmPassword: string;
}

export interface SignInRequest {
  userEmail: string;
  userPassword: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: UserApiResponse;
  token?: string;
}

export interface JWTPayload {
  userId: string;
  userEmail: string;
  roles: string[];
}

export type AuthMode = 'jwt' | 'better-auth' | 'cookie' | 'guest';

export interface AuthUser {
  userId: string;
  userEmail: string;
  userName: string;
  userEmailVerified: boolean;
  userImage?: string | null;
  userRoles?: string[];
}

export interface AuthSession {
  sessionId: string;
  userId: string;
  expiresAt: Date;
  ipAddress?: string;
  userAgent?: string;
}

export interface AuthSessionData {
  authUser: AuthUser;
  authSession: AuthSession;
  authMode: AuthMode;
}

export interface AuthError {
  authErrorMessage: string;
  authErrorStatus: number;
}

export interface AuthResult {
  authResultData: AuthSessionData | null;
  authResultError: AuthError | null;
}

export interface SessionRequest {
  authType?: "cookie" | "bearer";
}

export interface SessionResponse {
  success: boolean;
  message?: string;
  user?: {
    userId: string;
    userEmail: string | null;
    userName: string;
    roles: string[];
    createdAt?: Date;
    updatedAt?: Date;
  };
  session?: {
    sessionId: string;
    userId: string;
    expiresAt: string;
  };
  authMode?: AuthMode
}