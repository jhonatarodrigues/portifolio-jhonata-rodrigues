import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();

  const basePath = import.meta.env.BASE_URL;
  const router = createRouter({
    routeTree,
    basepath: basePath === "/" ? "/" : basePath.replace(/\/$/, ""),
    context: { queryClient },
    scrollRestoration: true,
    // Matches the trailing-slash URLs emitted by the static prerender pass.
    trailingSlash: "always",
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
