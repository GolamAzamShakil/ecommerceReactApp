/* eslint-disable @typescript-eslint/no-explicit-any */
// controller/routing/redirectHelpers.ts
import { redirect } from '@tanstack/react-router';

/**
 * Redirect to sign-in with optional redirect path and message
 */
export const redirectToSignIn = (
  redirectPath?: string, 
  message?: string
): never => {
  throw redirect({
    to: '/signin' as any,
    search: ((prev: any) => ({
      ...prev,
      ...(redirectPath && { redirect: redirectPath }),
      ...(message && { message }),
    })) as any,
  });
};

/**
 * Redirect to sign-up with optional redirect path and message
 */
export const redirectToSignUp = (
  redirectPath?: string, 
  message?: string
): never => {
  throw redirect({
    to: '/signup' as any,
    search: ((prev: any) => ({
      ...prev,
      ...(redirectPath && { redirect: redirectPath }),
      ...(message && { message }),
    })) as any,
  });
};

/**
 * Redirect to dashboard with optional message
 */
export const redirectToDashboard = (message?: string): never => {
  throw redirect({
    to: '/dashboard' as any,
    search: ((prev: any) => ({
      ...prev,
      ...(message && { message }),
    })) as any,
  });
};

/**
 * Redirect to home page
 */
export const redirectToHome = (): never => {
  throw redirect({
    to: '/' as any,
  });
};

/**
 * Redirect to profile page
 */
export const redirectToProfile = (): never => {
  throw redirect({
    to: '/profile' as any,
  });
};

/**
 * Generic redirect to any path with optional search params
 */
export const redirectToPath = (
  path: string, 
  searchParams?: Record<string, string>
): never => {
  throw redirect({
    to: path as any,
    search: ((prev: any) => ({
      ...prev,
      ...(searchParams || {}),
    })) as any,
  });
};

/**
 * Common redirect scenarios - all throw internally
 */
export const redirects = {
  /**
   * User needs to sign in to access protected resource
   */
  requireAuth: (currentPath: string): never => {
    return redirectToSignIn(currentPath, 'Please sign in to continue');
  },

  /**
   * Guest users cannot access - need registered account
   */
  requireRegistered: (currentPath: string): never => {
    return redirectToSignIn(
      currentPath, 
      'Please sign in with an account to access this feature'
    );
  },

  /**
   * User is already authenticated, send to dashboard
   */
  alreadyAuthenticated: (): never => {
    return redirectToDashboard();
  },

  /**
   * User lacks required permissions
   */
  insufficientPermissions: (): never => {
    return redirectToDashboard('You do not have permission to access this resource');
  },

  /**
   * Admin access required
   */
  adminRequired: (currentPath: string): never => {
    return redirectToSignIn(currentPath, 'Admin access required');
  },

  /**
   * Email verification required
   */
  emailVerificationRequired: (): never => {
    return redirectToPath('/verify-email', { 
      message: 'Please verify your email to continue' 
    });
  },

  /**
   * Subscription required
   */
  subscriptionRequired: (currentPath: string): never => {
    return redirectToPath('/premium', { 
      redirect: currentPath,
      message: 'Premium subscription required to access this feature' 
    });
  },

  /**
   * Custom redirect to specific path with message
   */
  custom: (path: string, message?: string): never => {
    return redirectToPath(path, message ? { message } : undefined);
  },

  /**
   * Go to home page
   */
  home: (): never => {
    return redirectToHome();
  },

  /**
   * Go to dashboard
   */
  dashboard: (message?: string): never => {
    return redirectToDashboard(message);
  },

  /**
   * Go to profile
   */
  profile: (): never => {
    return redirectToProfile();
  },
};