import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ProtectedRoute } from "../components/common/ProtectedRoute";
import { AppShell } from "../components/layout/AppShell";
import { LoginPage } from "../pages/auth/LoginPage";
import { SuperAdminDashboard } from "../pages/dashboard/SuperAdminDashboard";
import { HospitalAdminDashboard } from "../pages/dashboard/HospitalAdminDashboard";
import { DoctorDashboard } from "../pages/doctor/DoctorDashboard";
import { PatientPortal } from "../pages/patient/PatientPortal";
import { ModulePlaceholder } from "../pages/shared/ModulePlaceholder";

function RoleHome() {
  const { user } = useAuth();
  if (user?.role === "super_admin") return <SuperAdminDashboard />;
  if (user?.role === "doctor") return <DoctorDashboard />;
  if (user?.role === "patient") return <PatientPortal />;
  return <HospitalAdminDashboard />;
}

export function AppRouter() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/app" replace /> : <LoginPage />}
      />

      <Route element={<ProtectedRoute />}>
        <Route path="/app" element={<AppShell />}>
          <Route index element={<RoleHome />} />
          <Route
            path="patients"
            element={
              <ModulePlaceholder
                title="Patient Management"
                description="Registration, records, triage context, and medical profile tracking."
              />
            }
          />
          <Route
            path="appointments"
            element={
              <ModulePlaceholder
                title="Appointment Management"
                description="Smart scheduling, check-in flow, status transitions, and reminders."
              />
            }
          />
          <Route
            path="labs"
            element={
              <ModulePlaceholder
                title="Lab Management"
                description="Test orders, result lifecycle, and diagnostic turnaround visibility."
              />
            }
          />
          <Route
            path="billing"
            element={
              <ModulePlaceholder
                title="Billing and Finance"
                description="Invoice generation, payment tracking, and finance insights."
              />
            }
          />
          <Route
            path="analytics"
            element={
              <ModulePlaceholder
                title="Analytics Dashboard"
                description="Operational and financial metrics using role-aware visualizations."
              />
            }
          />
          <Route
            path="timeline"
            element={<PatientPortal />}
          />
          <Route
            path="hospitals"
            element={
              <ModulePlaceholder
                title="Hospital Tenants"
                description="SaaS tenant onboarding, package management, and status control."
              />
            }
          />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/app" replace />} />
    </Routes>
  );
}
