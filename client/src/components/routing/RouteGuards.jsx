import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  selectIsAuthenticated,
  selectIsInitializing,
  selectUser,
} from "../../features/auth/authSlice";

const FullScreenSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <span
      className="spinner"
      style={{ borderTopColor: "#F97316", border: "2px solid #E2E8F0", borderTopWidth: 2 }}
    />
  </div>
);

/** Blocks authenticated users from visiting auth routes */
export const PublicRoute = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isInitializing = useSelector(selectIsInitializing);

  if (isInitializing) return <FullScreenSpinner />;
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <Outlet />;
};

/** Requires authentication — redirects to login if not signed in */
export const ProtectedRoute = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isInitializing = useSelector(selectIsInitializing);

  if (isInitializing) return <FullScreenSpinner />;
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};
