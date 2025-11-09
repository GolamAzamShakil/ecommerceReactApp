/* eslint-disable @typescript-eslint/no-explicit-any */
// controller/routing/baseRoutes.ts
import { type AuthSessionData } from "@/lib/authentication";
import { createRootRoute, createRoute } from "@tanstack/react-router";
import { z } from "zod";
import { redirects } from "../redirectsHelper";
import type { RouterContext } from "@/controller/routing/config/RouterConfig";
import { verifyBetterAuthSession } from "@/lib/authentication/BetterAuthService";
//import signinForm from "@/view/auth/SigninForm";
//import signupForm from "@/view/auth/SignupForm";

// Auth verification for router context
export const getAuthContext = async (): Promise<AuthSessionData | null> => {
  //return verifySession();
  return verifyBetterAuthSession();
};

// Define search schema for routes that need redirect/message
const authSearchSchema = z
  .object({
    redirect: z.string().optional().catch(undefined),
    message: z.string().optional().catch(undefined),
  })
  .catch({});

// Root route with auth context - use createRootRoute
export const rootRoute = createRootRoute({
  beforeLoad: async () => {
    const auth = await getAuthContext();
    return { auth } as RouterContext;
  },
});

// Public routes (accessible without auth)
export const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
});

export const signInRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/signin",
  validateSearch: authSearchSchema,
  beforeLoad: async ({ context }) => {
    if (context.auth) {
      return redirects.alreadyAuthenticated();
    }
  },
  //component: signinForm,
});

export const signUpRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/signup",
  validateSearch: authSearchSchema,
  beforeLoad: async ({ context }) => {
    if (context.auth) {
      return redirects.alreadyAuthenticated();
    }
  },
  //component: signupForm,
});

// Protected routes (require authentication)
export const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  beforeLoad: async ({ context, location }) => {
    if (!context.auth) {
      return redirects.requireAuth(location.pathname);
    }
    return context;
  },
});

export const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  beforeLoad: async ({ context, location }) => {
    if (!context.auth) {
      return redirects.requireAuth(location.pathname);
    }
    return context;
  },
});

// Protected routes that exclude guests
export const premiumRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/premium",
  beforeLoad: async ({ context, location }) => {
    if (!context.auth) {
      return redirects.requireAuth(location.pathname);
    }

    // Block guest users
    if (context.auth.authMode === "guest") {
      return redirects.requireRegistered(location.pathname);
    }

    return context;
  },
});
