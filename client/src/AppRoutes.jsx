import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchMe } from "./features/auth/authSlice";
import { PublicRoute, ProtectedRoute } from "./components/routing/RouteGuards";

// Auth pages
import LoginPage from "./features/auth/LoginPage";
import RoleSelectionPage from "./features/auth/RoleSelectionPage";
import CustomerRegisterPage from "./features/auth/CustomerRegisterPage";
import ProviderRegisterPage from "./features/auth/ProviderRegisterPage";
import { EmailVerifyPage, PhoneVerifyPage } from "./features/auth/OtpVerifyPage";
import ForgotPasswordPage from "./features/auth/ForgotPasswordPage";
import ResetPasswordPage from "./features/auth/ResetPasswordPage";

// Protected pages
import DashboardPage from "./features/dashboard/DashboardPage";
import ProfilePage from "./features/profile/ProfilePage";

const AppRoutes = () => {
  const dispatch = useDispatch();

  // On mount: silently try to restore session via /me
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) dispatch(fetchMe());
    else {
      // mark initializing as done without a token
      import("./features/auth/authSlice").then(({ setInitializing }) =>
        dispatch(setInitializing(false))
      );
    }
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* ── Public auth routes (redirect to dashboard if logged in) ── */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RoleSelectionPage />} />
          <Route path="/register/customer" element={<CustomerRegisterPage />} />
          <Route path="/register/provider" element={<ProviderRegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Route>

        {/* ── Protected routes ── */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/verify/email" element={<EmailVerifyPage />} />
          <Route path="/verify/phone" element={<PhoneVerifyPage />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
