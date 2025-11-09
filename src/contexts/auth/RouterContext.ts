import type { RouterContext } from "@/controller/routing/routes/routeTree";
import {
  getJwtTokens,
  verifyBetterAuthSession,
  verifyJwtSession,
  type AuthSessionData,
} from "@/lib/authentication";

export const routerAuthContext = (
  auth: AuthSessionData | null
): RouterContext => {
  return {
    auth,

    // Auth state helpers
    isAuthenticated: !!auth,
    isGuest: auth?.authMode === "guest",
    isRegistered: auth !== null && auth.authMode !== "guest",

    // User helpers
    getUser: () => auth?.authUser || null,
    getUserId: () => auth?.authUser.userId || null,
    getUserEmail: () => auth?.authUser.userEmail || null,
    getUserRoles: () => auth?.authUser.userRoles || [],

    // Permission helpers
    hasRole: (role: string) =>
      auth?.authUser.userRoles?.includes(role) ?? false,
    hasAnyRole: (roles: string[]) =>
      roles.some((role) => auth?.authUser.userRoles?.includes(role)) ?? false,
    hasAllRoles: (roles: string[]) =>
      roles.every((role) => auth?.authUser.userRoles?.includes(role)) ?? false,
    isEmailVerified: () => auth?.authUser.userEmailVerified ?? false,

    // Auth mode helpers
    isJwtAuth: () => auth?.authMode === "jwt",
    isBetterAuth: () => auth?.authMode === "better-auth",

    // Session helpers
    refreshAuth: async () => {
      // Check JWT first
      const { accessToken } = getJwtTokens();

      if (accessToken) {
        const jwtSession = await verifyJwtSession();
        if (jwtSession) return jwtSession;
      }

      // Check better-auth session
      const betterAuthSession = await verifyBetterAuthSession();
      return betterAuthSession;
    },

    clearAuth: () => {
      // This will be handled by the auth context
      // Just a placeholder for router context
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("auth-cleared"));
      }
    },
  };
};
