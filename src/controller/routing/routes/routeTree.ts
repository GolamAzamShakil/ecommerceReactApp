import {
  dashboardRoute,
  indexRoute,
  premiumRoute,
  profileRoute,
  rootRoute,
  signInRoute,
  signUpRoute,
} from "./baseRoutes";

// Route tree with all routes
export const routeTree = rootRoute.addChildren([
  indexRoute,
  signInRoute,
  signUpRoute,
  dashboardRoute,
  profileRoute,
  premiumRoute,
  /* 
  productsRoute,
  productDetailRoute,
  subscriptionsRoute.addChildren([
    subscriptionsIndexRoute,
    subscriptionsShortRoute,
    subscriptionsLongRoute,
  ]), 
  */
]);

export { routerAuthContext as createRouterContext } from "@/contexts/auth/RouterContext";

export type { RouterContext } from "@/types/RoutingType";
