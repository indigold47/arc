import {
  createRouter,
  createRoute,
  createRootRoute,
  RouterProvider,
  Outlet,
  Navigate,
} from '@tanstack/react-router'
import { Toaster } from 'sonner'
import { AuthProvider, useAuth } from '@/hooks/useAuth'
import { OfflineBanner } from '@/components/shared/offline-banner'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { HomePageSkeleton } from '@/components/shared/skeleton'
import Login from '@/pages/Login'
import Signup from '@/pages/Signup'
import ForgotPassword from '@/pages/ForgotPassword'
import Onboarding from '@/pages/Onboarding'
import Home from '@/pages/Home'
import Settings from '@/pages/Settings'

// Root layout
const rootRoute = createRootRoute({
  component: () => (
    <>
      <OfflineBanner />
      <Outlet />
    </>
  ),
})

// Auth guard components
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, userProfile, loading } = useAuth()

  if (loading) return <HomePageSkeleton />
  if (!user) return <Navigate to="/login" />
  if (userProfile && !userProfile.hasCompletedOnboarding) {
    return <Navigate to="/onboarding" />
  }

  return <>{children}</>
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user, userProfile, loading } = useAuth()

  if (loading) return <HomePageSkeleton />
  if (user && userProfile?.hasCompletedOnboarding) {
    return <Navigate to="/" />
  }

  return <>{children}</>
}

function OnboardingRoute({ children }: { children: React.ReactNode }) {
  const { user, userProfile, loading } = useAuth()

  if (loading) return <HomePageSkeleton />
  if (!user) return <Navigate to="/login" />
  if (userProfile?.hasCompletedOnboarding) return <Navigate to="/" />

  return <>{children}</>
}

// Routes
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: () => (
    <PublicRoute>
      <Login />
    </PublicRoute>
  ),
})

const signupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/signup',
  component: () => (
    <PublicRoute>
      <Signup />
    </PublicRoute>
  ),
})

const forgotPasswordRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/forgot-password',
  component: () => (
    <PublicRoute>
      <ForgotPassword />
    </PublicRoute>
  ),
})

const onboardingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/onboarding',
  component: () => (
    <OnboardingRoute>
      <Onboarding />
    </OnboardingRoute>
  ),
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => (
    <ProtectedRoute>
      <Home />
    </ProtectedRoute>
  ),
})

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/settings',
  component: () => (
    <ProtectedRoute>
      <Settings />
    </ProtectedRoute>
  ),
})

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '*',
  component: () => <Navigate to="/" />,
})

// Router
const routeTree = rootRoute.addChildren([
  homeRoute,
  loginRoute,
  signupRoute,
  forgotPasswordRoute,
  onboardingRoute,
  settingsRoute,
  notFoundRoute,
])

const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <RouterProvider router={router} />
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              fontFamily: 'Inter, sans-serif',
              borderRadius: '12px',
            },
          }}
        />
      </AuthProvider>
    </ErrorBoundary>
  )
}
