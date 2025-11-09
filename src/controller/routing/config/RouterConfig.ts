// controller/routing/RouterConfig.ts
import { createRouter } from "@tanstack/react-router";
import type { AuthSessionData } from "@/lib/authentication";
import { createRouterContext, routeTree } from "@/controller/routing/routes/routeTree";


export type RouterContext = {
  auth: AuthSessionData | null;
};

// Create router instance
export const router = createRouter({
  routeTree,
  context: createRouterContext(null),
  /* context: {
    auth: null,
  } satisfies RouterContext, */
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 0,
});

//export type AppRouter = typeof router;

// Type declaration for router
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router    //ReturnType<typeof createRouter<typeof routeTree>>;         //AppRouter;
  }
}
