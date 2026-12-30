import { createBrowserRouter } from "react-router";
import { LoadingScreen } from "../shared/ui/LoadingScreen";
import { NotFoundPage } from "./NotFoundPage";
import { RootLayout } from "./RootLayout";
import { RouteErrorPage } from "./RouteErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    ErrorBoundary: RouteErrorPage,
    HydrateFallback: LoadingScreen,
    children: [
      {
        index: true,
        lazy: async () => ({
          Component: (await import("../features/home/HomePage")).HomePage,
        }),
      },
      {
        path: "practice",
        lazy: async () => ({
          Component: (await import("../features/practice/PracticePage")).PracticePage,
        }),
      },
      {
        path: "benchmark",
        lazy: async () => ({
          Component: (await import("../features/benchmark/BenchmarkPage")).BenchmarkPage,
        }),
      },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
