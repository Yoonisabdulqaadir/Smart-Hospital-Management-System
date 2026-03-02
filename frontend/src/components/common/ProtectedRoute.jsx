import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function ProtectedRoute({ roles = [] }) {
  const { isAuthenticated, user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg">
        <div className="card-vigma w-full max-w-sm p-6">
          <div className="skeleton h-4 w-2/3 rounded" />
          <div className="mt-3 skeleton h-10 w-full rounded-field" />
          <div className="mt-3 skeleton h-10 w-full rounded-action" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (roles.length > 0 && !roles.includes(user?.role)) {
    return <Navigate to="/app" replace />;
  }

  return <Outlet />;
}

