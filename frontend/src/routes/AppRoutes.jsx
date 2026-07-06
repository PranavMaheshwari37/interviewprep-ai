import { Navigate, Route, Routes } from "react-router-dom";

import AppShell from "../components/layout/AppShell.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import DashboardPage from "../pages/DashboardPage.jsx";
import GenerateReportPage from "../pages/GenerateReportPage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import ReportDetailPage from "../pages/ReportDetailPage.jsx";

function ProtectedRoute({ children }) {
  const { authenticated, loading } = useAuth();

  if (loading) {
    return <div className="grid min-h-screen place-items-center font-semibold">Loading...</div>;
  }

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function PublicOnlyRoute({ children }) {
  const { authenticated, loading } = useAuth();

  if (loading) {
    return <div className="grid min-h-screen place-items-center font-semibold">Loading...</div>;
  }

  if (authenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <LoginPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/reports/new" element={<GenerateReportPage />} />
        <Route path="/reports/:id" element={<ReportDetailPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
