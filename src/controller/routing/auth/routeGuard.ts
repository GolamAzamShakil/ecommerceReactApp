/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
// controller/routing/routeGuards.ts
import type { AuthMode } from "@/lib/authentication";
import { redirects, redirectToSignIn } from "../redirectsHelper";
import type { RouterContext } from "@/controller/routing/config/RouterConfig";

export interface RouteGuardConfig {
  requireAuth?: boolean;
  allowGuests?: boolean;
  requiredAuthModes?: AuthMode[];
  redirectTo?: string;
  redirectMessage?: string;
}

interface BeforeLoadContext {
  context: RouterContext;
  location: {
    pathname: string;
    search: Record<string, any>;
    hash: string;
    href: string;
  };
}

/**
 * Generic route guard factory for beforeLoad hooks
 */
export const createRouteGuard = (config: RouteGuardConfig = {}) => {
  const {
    requireAuth = false,
    allowGuests = true,
    requiredAuthModes = [],
    redirectTo = "/signin",
    redirectMessage,
  } = config;

  return async ({ context, location }: BeforeLoadContext) => {
    const { auth } = context;

    // Check if authentication is required
    if (requireAuth && !auth) {
      return redirectToSignIn(
        location.pathname,
        redirectMessage || "Please sign in to continue"
      );
    }

    // Check if guests are allowed
    if (auth && !allowGuests && auth.authMode === "guest") {
      return redirectToSignIn(
        location.pathname,
        redirectMessage || "Guest accounts cannot access this resource"
      );
    }

    // Check specific auth modes
    if (
      auth &&
      requiredAuthModes.length > 0 &&
      !requiredAuthModes.includes(auth.authMode)
    ) {
      return redirectToSignIn(
        location.pathname,
        redirectMessage || "You do not have permission to access this resource"
      );
    }

    return context;
  };
};

/**
 * Pre-configured guards for common scenarios
 */
export const RouteGuards = {
  // Require any authentication (including guests)
  authenticated: createRouteGuard({
    requireAuth: true,
    allowGuests: true,
  }),

  // Require non-guest authentication (JWT or better-auth)
  registeredUser: createRouteGuard({
    requireAuth: true,
    allowGuests: false,
    redirectMessage: "Please sign in with an account to access this feature",
  }),

  // Require JWT authentication only
  jwtOnly: createRouteGuard({
    requireAuth: true,
    allowGuests: false,
    requiredAuthModes: ["jwt"],
    redirectMessage: "This feature requires a full account",
  }),

  // Require better-auth authentication only
  betterAuthOnly: createRouteGuard({
    requireAuth: true,
    allowGuests: false,
    requiredAuthModes: ["better-auth"],
    redirectMessage: "This feature requires better-auth authentication",
  }),

  // Public route (redirect if already authenticated)
  public: async ({ context }: BeforeLoadContext) => {
    if (context.auth) {
      return redirects.alreadyAuthenticated();
    }
    return context;
  },

  // Admin guard
  admin: async ({ context, location }: BeforeLoadContext) => {
    const { auth } = context;

    if (!auth) {
      return redirects.adminRequired(location.pathname);
    }

    // Check for admin role
    const isAdmin = auth.authUser.userRoles?.includes("admin");
    if (!isAdmin) {
      return redirects.insufficientPermissions();
    }

    return context;
  },

  // Custom role guard
  requireRole: (role: string, redirectMessage?: string) => {
    return async ({ context, location }: BeforeLoadContext) => {
      const { auth } = context;

      if (!auth) {
        return redirectToSignIn(location.pathname, "Authentication required");
      }

      const hasRole = auth.authUser.userRoles?.includes(role);
      if (!hasRole) {
        return redirectToSignIn(
          location.pathname,
          redirectMessage || `Role '${role}' required to access this resource`
        );
      }

      return context;
    };
  },

  // Verified email guard
  verifiedEmailOnly: async ({ context, location }: BeforeLoadContext) => {
    const { auth } = context;

    if (!auth) {
      return redirectToSignIn(location.pathname, "Authentication required");
    }

    if (auth?.authUser.userEmailVerified && !auth.authUser.userEmailVerified) {
      return redirects.emailVerificationRequired();
    }

    return context;
  },
};

/**
 * Helper hook to check permissions in components
 * Use this in your React components to conditionally render based on auth state
 */
export const useRoutePermissions = (auth: RouterContext["auth"]) => {
  return {
    isAuthenticated: !!auth,
    isGuest: auth?.authMode === "guest",
    isRegistered: auth !== null && auth.authMode !== "guest",
    isJwtUser: auth?.authMode === "jwt",
    isBetterAuthUser: auth?.authMode === "better-auth",
    isEmailVerified: auth?.authUser.userEmailVerified ?? false,
    hasRole: (role: string) =>
      auth?.authUser.userRoles?.includes(role) ?? false,
    hasAnyRole: (roles: string[]) =>
      roles.some((role) => auth?.authUser.userRoles?.includes(role)) ?? false,
    hasAllRoles: (roles: string[]) =>
      roles.every((role) => auth?.authUser.userRoles?.includes(role)) ?? false,
  };
};
