import type { AuthSessionData } from "./AuthType";

export interface RouterContext {
  auth: AuthSessionData | null;
  
  // Auth state helpers
  isAuthenticated: boolean;
  isGuest: boolean;
  isRegistered: boolean;
  
  // User helpers
  getUser: () => AuthSessionData['authUser'] | null;
  getUserId: () => string | null;
  getUserEmail: () => string | null;
  getUserRoles: () => string[];
  
  // Permission helpers
  hasRole: (role: string) => boolean;
  hasAnyRole: (roles: string[]) => boolean;
  hasAllRoles: (roles: string[]) => boolean;
  isEmailVerified: () => boolean;
  
  // Auth mode helpers
  isJwtAuth: () => boolean;
  isBetterAuth: () => boolean;
  
  // Session helpers
  refreshAuth: () => Promise<AuthSessionData | null>;
  clearAuth: () => void;
}