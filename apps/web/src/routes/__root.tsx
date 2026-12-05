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
import type { orpc } from "@/utils/orpc";
import Header from "../components/header";
import { THEME_SCRIPT } from "../components/theme-toggle";
// biome-ignore lint/correctness/noUnresolvedImports: Vite resolves the ?url suffix at build time
import appCss from "../index.css?url";

/** Where the course is served: "/" locally, the repository path on Pages. */
const BASE = import.meta.env.BASE_URL;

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
        title: "Building Agentic Factories",
      },
      {
        name: "description",
        content:
          "A free, visual course on how work gets built by agents, from one model call to a whole factory.",
      },
      { name: "theme-color", content: "#ffffff" },
      { property: "og:title", content: "Building Agentic Factories" },
      { property: "og:image", content: `${BASE}og.png` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "icon", href: `${BASE}favicon.svg`, type: "image/svg+xml" },
      {
        rel: "icon",
        href: `${BASE}favicon-32.png`,
        sizes: "32x32",
        type: "image/png",
      },
      { rel: "apple-touch-icon", href: `${BASE}apple-touch-icon.png` },
      { rel: "manifest", href: `${BASE}site.webmanifest` },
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
            <Header />
            <div className="flex min-h-0 flex-1 flex-col">
              <Outlet />
            </div>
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
