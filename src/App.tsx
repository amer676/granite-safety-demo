import { createRouter, createRootRoute, createRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import { LandingPage } from './components/LandingPage';
import { CoursePlayer } from './components/CoursePlayer';

// Root route
const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

// Landing page route
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LandingPage,
});

// Course player route
const courseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/course',
  component: CoursePlayer,
});

// Build the route tree
const routeTree = rootRoute.addChildren([indexRoute, courseRoute]);

// Create the router
const router = createRouter({ routeTree });

// Register router for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return <RouterProvider router={router} />;
}

export default App;
