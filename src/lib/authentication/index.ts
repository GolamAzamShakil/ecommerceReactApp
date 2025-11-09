
// Context and Provider
export { AuthProvider } from '@/contexts/auth/AuthContext';
export type { AuthContextType } from '@/contexts/auth/AuthContext';

// Hook
export { useAuth } from '@/hooks/user/useAuth';

// Services
export {
  signInWithJwt,
  signInWithBetterAuth,
  signInAsGuest,
  signOut,
  signUpWithJwt,
  verifyJwtSession,
  verifyBetterAuthSession,
} from './BetterAuthService';

// Types
export type {
  AuthMode,
  AuthUser,
  AuthSession,
  AuthSessionData,
  AuthError,
  AuthResult,
} from '@/types/AuthType';

// API Clients
export {
  betterAuthApiClient,
  jwtAuthApiClient,
  setJwtTokens,
  clearJwtTokens,
  getJwtTokens,
  refreshJwtToken,
} from './AuthApiClient';

// Better Auth Config
export { auth } from '../config/BetterAuthConfig';
export type { Session as BetterAuthSession, User as BetterAuthUser } from '../config/BetterAuthConfig';