import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { type ReactNode, Suspense, lazy } from "react";
import { ErrorBoundary } from "./components/ErrorDisplay";
import { Layout } from "./components/Layout";
import { PageLoader } from "./components/LoadingSpinner";
import { PlayerProvider } from "./context/player-context";

const Home = lazy(() => import("./pages/Home"));
const SongDetail = lazy(() => import("./pages/SongDetail"));
const Upload = lazy(() => import("./pages/Upload"));
const Profile = lazy(() => import("./pages/Profile"));
const ProfileView = lazy(() => import("./pages/ProfileView"));
const Admin = lazy(() => import("./pages/Admin"));
const Login = lazy(() => import("./pages/Login"));

function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <Layout>
      <ErrorBoundary>
        <Suspense fallback={<PageLoader />}>{children}</Suspense>
      </ErrorBoundary>
    </Layout>
  );
}

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <PlayerProvider>
      <Outlet />
    </PlayerProvider>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <PageWrapper>
      <Home />
    </PageWrapper>
  ),
});

const songRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/song/$id",
  component: () => (
    <PageWrapper>
      <SongDetail />
    </PageWrapper>
  ),
});

const uploadRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/upload",
  component: () => (
    <PageWrapper>
      <Upload />
    </PageWrapper>
  ),
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: () => (
    <PageWrapper>
      <Profile />
    </PageWrapper>
  ),
});

const profileViewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile/$principal",
  component: () => (
    <PageWrapper>
      <ProfileView />
    </PageWrapper>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => (
    <PageWrapper>
      <Admin />
    </PageWrapper>
  ),
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <PageWrapper>
      <Login />
    </PageWrapper>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  songRoute,
  uploadRoute,
  profileRoute,
  profileViewRoute,
  adminRoute,
  loginRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
