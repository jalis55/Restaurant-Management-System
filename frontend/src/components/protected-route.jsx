import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useAuth } from "@/hooks/use-auth";
import { canAccessPath, getDefaultPathForRole, getUserRole } from "@/lib/navigation";

function AuthLoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-workspace px-6">
      <div className="workspace-panel px-8 py-6 text-center" role="status">
        <h1 className="text-xl font-semibold tracking-tight text-slate-950">Checking your session</h1>
        <p className="mt-2 text-sm text-slate-500">One moment while we connect you to the dashboard.</p>
      </div>
    </div>
  );
}

function ProtectedRoute() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <AuthLoadingScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  const role = getUserRole(user);
  const isRootPath = location.pathname === "/";

  if (!isRootPath && !canAccessPath(role, location.pathname)) {
    return <Navigate to={getDefaultPathForRole(role)} replace />;
  }

  return <Outlet />;
}

function GuestRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <AuthLoadingScreen />;
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export { GuestRoute, ProtectedRoute };
