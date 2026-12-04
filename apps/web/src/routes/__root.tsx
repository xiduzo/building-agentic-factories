import { Toaster } from "@factories/ui/components/sonner";
import type { QueryClient } from "@tanstack/react-query";

import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import Footer from "@/components/footer";
import type { orpc } from "@/utils/orpc";
import Header from "../components/header";
import { THEME_SCRIPT } from "../components/theme-toggle";
// biome-ignore lint/correctness/noUnresolvedImports: Vite resolves the ?url suffix at build time
import appCss from "../index.css?url";
export interface RouterAppContext {
  orpc: typeof orpc;
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterAppContext>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Building Software Factories",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    scripts: [{ children: THEME_SCRIPT }],
  }),

  component: RootDocument,
});

/** A lesson fills the window and brings its own header and step bar. */
const LESSON = "/learn/$lesson/$step";

function RootDocument() {
  const inLesson = useRouterState({
    select: (state) => state.matches.some((match) => match.routeId === LESSON),
  });
  // The home page is one screen: the hero, with no footer under it.
  const atHome = useRouterState({
    select: (state) => state.location.pathname === "/",
  });
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {inLesson ? (
          <Outlet />
        ) : (
          <div className="flex min-h-svh flex-col">
            <Header wide={atHome} />
            <div className="flex-1">
              <Outlet />
            </div>
            {atHome ? null : <Footer />}
          </div>
        )}
        <Toaster richColors />
        <TanStackRouterDevtools position="bottom-left" />
        <ReactQueryDevtools buttonPosition="bottom-right" position="bottom" />
        <Scripts />
      </body>
    </html>
  );
}
