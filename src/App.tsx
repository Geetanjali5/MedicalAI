// App.tsx - Main application entry point with routing and protected routes
import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import { UserRole } from './types';
import { Layout } from './components/common/Layout';

// Public Pages
import { LandingPage } from './pages/landing/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { AdminLoginPage } from './pages/auth/AdminLoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';

// Patient Pages
import { PatientDashboard } from './pages/patient/PatientDashboard';
import { EmergencyAssistancePage } from './pages/patient/EmergencyAssistancePage';
import { BookAppointmentPage } from './pages/patient/BookAppointmentPage';
import { MedicalRecordsPage } from './pages/patient/MedicalRecordsPage';
import { PrescriptionsPage } from './pages/patient/PrescriptionsPage';
import { LabReportsPage } from './pages/patient/LabReportsPage';
import { AiHealthAssistantPage } from './pages/patient/AiHealthAssistantPage';
import { MessagesPage } from './pages/patient/MessagesPage';
import { RemindersPage } from './pages/patient/RemindersPage';
import { HealthOverviewPage } from './pages/patient/HealthOverviewPage';
import { MyDoctorsPage } from './pages/patient/MyDoctorsPage';
import { MyAppointmentsPage } from './pages/patient/MyAppointmentsPage';

// Doctor Pages
import { DoctorDashboard } from './pages/doctor/DoctorDashboard';
import { PatientsPage } from './pages/doctor/PatientsPage';
import { PatientProfilePage } from './pages/doctor/PatientProfilePage';
import { AppointmentsPage } from './pages/doctor/AppointmentsPage';
import { DoctorPrescriptionsPage } from './pages/doctor/PrescriptionsPage';
import { LabReportsReviewPage } from './pages/doctor/LabReportsReviewPage';
import { AiCopilotPage } from './pages/doctor/AiCopilotPage';
import { DoctorAnalyticsPage } from './pages/doctor/DoctorAnalyticsPage';
import { DoctorTasksPage } from './pages/doctor/DoctorTasksPage';
import { DocumentManagementPage } from './pages/doctor/DocumentManagementPage';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { UserManagementPage } from './pages/admin/UserManagementPage';
import { DoctorManagementPage } from './pages/admin/DoctorManagementPage';
import { PatientManagementPage } from './pages/admin/PatientManagementPage';
import { AdminAppointmentsPage } from './pages/admin/AdminAppointmentsPage';
import { DocumentManagementPage as AdminDocumentManagementPage } from './pages/admin/DocumentManagementPage';
import { DepartmentsManagementPage } from './pages/admin/DepartmentsManagementPage';
import { AiKnowledgeBasePage } from './pages/admin/AiKnowledgeBasePage';
import { RolesPermissionsPage } from './pages/admin/RolesPermissionsPage';
import { AuditLogsPage } from './pages/admin/AuditLogsPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';
import { BillingPage } from './pages/admin/BillingPage';
import { SupportTicketsPage } from './pages/admin/SupportTicketsPage';

// Common Pages
import { ProfilePage } from './pages/common/ProfilePage';
import { SettingsPage } from './pages/common/SettingsPage';
import { NotificationsPage } from './pages/common/NotificationsPage';

import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

// Wrapper that keeps Sidebar active tab in sync and routes all clicks
const RoleLayout: React.FC<{ role: UserRole; children: React.ReactNode }> = ({ role, children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);
  const currentTab = pathSegments[1] || 'dashboard';

  const handleNavigate = (tab: string) => {
    if (tab === 'login') {
      navigate('/login');
    } else if (tab === 'dashboard' || tab === '') {
      navigate(`/${role}/dashboard`);
    } else if (tab.startsWith('/')) {
      navigate(tab);
    } else {
      navigate(`/${role}/${tab}`);
    }
  };

  return (
    <Layout currentTab={currentTab} onNavigate={handleNavigate}>
      {children}
    </Layout>
  );
};

// Main routes configuration
const AppRoutes: React.FC = () => {
  const navigate = useNavigate();
  const [selectedPatientId, setSelectedPatientId] = useState<string>('');

  const handlePostAuth = (role: UserRole) => {
    navigate(`/${role}/dashboard`, { replace: true });
  };

  const handleAuthNav = (page: string) => {
    navigate(page.startsWith('/') ? page : `/${page}`);
  };

  const handlePatientNav = (tab: string) => {
    if (tab === 'login') navigate('/login');
    else if (tab.startsWith('/')) navigate(tab);
    else navigate(`/patient/${tab}`);
  };

  const handleDoctorNav = (tab: string) => {
    if (tab === 'login') navigate('/login');
    else if (tab.startsWith('/')) navigate(tab);
    else navigate(`/doctor/${tab}`);
  };

  const handleAdminNav = (tab: string) => {
    if (tab === 'login') navigate('/login');
    else if (tab.startsWith('/')) navigate(tab);
    else navigate(`/admin/${tab}`);
  };

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/about" element={<Navigate to="/#about" replace />} />
      <Route path="/security" element={<Navigate to="/#security" replace />} />
      <Route path="/contact" element={<Navigate to="/#contact" replace />} />
      <Route path="/login" element={<LoginPage onNavigate={handleAuthNav} onSuccessRoleRoute={handlePostAuth} />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/register" element={<RegisterPage onNavigate={handleAuthNav} onSuccessRoleRoute={handlePostAuth} />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage onNavigate={handleAuthNav} />} />

      {/* Standalone Emergency Route for Authenticated Patients (Redirects unauthenticated to login) */}
      <Route
        path="/emergency"
        element={
          <ProtectedRoute allowedRoles={["patient"]}>
            <RoleLayout role="patient">
              <EmergencyAssistancePage />
            </RoleLayout>
          </ProtectedRoute>
        }
      />

      {/* Patient protected routes */}
      <Route element={<ProtectedRoute allowedRoles={["patient"]} />}> 
        <Route
          path="/patient/*"
          element={
            <RoleLayout role="patient">
              <Routes>
                <Route path="dashboard" element={<PatientDashboard onNavigate={handlePatientNav} />} />
                <Route path="emergency" element={<EmergencyAssistancePage />} />
                <Route path="appointments" element={<MyAppointmentsPage onNavigate={handlePatientNav} />} />
                <Route path="book-appointment" element={<BookAppointmentPage onNavigate={handlePatientNav} />} />
                <Route path="doctors" element={<MyDoctorsPage onNavigate={handlePatientNav} />} />
                <Route path="records" element={<MedicalRecordsPage onNavigate={handlePatientNav} />} />
                <Route path="lab-reports" element={<LabReportsPage onNavigate={handlePatientNav} />} />
                <Route path="prescriptions" element={<PrescriptionsPage onNavigate={handlePatientNav} />} />
                <Route path="ai-assistant" element={<AiHealthAssistantPage />} />
                <Route path="messages" element={<MessagesPage />} />
                <Route path="reminders" element={<RemindersPage />} />
                <Route path="health-overview" element={<HealthOverviewPage />} />
                {/* Common pages */}
                <Route path="profile" element={<ProfilePage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Routes>
            </RoleLayout>
          }
        />
      </Route>

      {/* Doctor protected routes */}
      <Route element={<ProtectedRoute allowedRoles={["doctor"]} />}> 
        <Route
          path="/doctor/*"
          element={
            <RoleLayout role="doctor">
              <Routes>
                <Route
                  path="dashboard"
                  element={
                    <DoctorDashboard
                      onNavigate={handleDoctorNav}
                      onSelectPatient={(id) => {
                        setSelectedPatientId(id);
                        navigate(`/doctor/patient-profile/${id}`);
                      }}
                    />
                  }
                />
                <Route
                  path="patients"
                  element={
                    <PatientsPage
                      onNavigate={handleDoctorNav}
                      onSelectPatient={(id) => {
                        setSelectedPatientId(id);
                        navigate(`/doctor/patient-profile/${id}`);
                      }}
                    />
                  }
                />
                <Route path="patient-profile" element={<PatientProfilePage patientId={selectedPatientId} onNavigate={handleDoctorNav} />} />
                <Route path="patient-profile/:patientId" element={<PatientProfilePage patientId={selectedPatientId} onNavigate={handleDoctorNav} />} />
                <Route
                  path="appointments"
                  element={
                    <AppointmentsPage
                      onNavigate={handleDoctorNav}
                      onSelectPatient={(id) => {
                        setSelectedPatientId(id);
                        navigate(`/doctor/patient-profile/${id}`);
                      }}
                    />
                  }
                />
                <Route path="prescriptions" element={<DoctorPrescriptionsPage />} />
                <Route path="lab-reports" element={<LabReportsReviewPage />} />
                <Route path="records" element={<DocumentManagementPage />} />
                <Route path="messages" element={<MessagesPage />} />
                <Route path="ai-copilot" element={<AiCopilotPage />} />
                <Route path="tasks" element={<DoctorTasksPage />} />
                <Route path="reminders" element={<DoctorTasksPage />} />
                <Route path="analytics" element={<DoctorAnalyticsPage />} />
                {/* Common pages */}
                <Route path="profile" element={<ProfilePage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Routes>
            </RoleLayout>
          }
        />
      </Route>

      {/* Admin protected routes */}
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}> 
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route
          path="/admin/*"
          element={
            <RoleLayout role="admin">
              <Routes>
                <Route path="dashboard" element={<AdminDashboard onNavigate={handleAdminNav} />} />
                <Route path="users" element={<UserManagementPage />} />
                <Route path="doctors" element={<DoctorManagementPage />} />
                <Route path="patients" element={<PatientManagementPage onSelectPatient={(id) => setSelectedPatientId(id)} />} />
                <Route path="patient-profile" element={<PatientProfilePage patientId={selectedPatientId} onNavigate={handleAdminNav} />} />
                <Route path="patient-profile/:patientId" element={<PatientProfilePage patientId={selectedPatientId} onNavigate={handleAdminNav} />} />
                <Route path="appointments" element={<AdminAppointmentsPage />} />
                <Route path="billing" element={<BillingPage />} />
                <Route path="documents" element={<AdminDocumentManagementPage />} />
                <Route path="lab-reports" element={<LabReportsReviewPage />} />
                <Route path="prescriptions" element={<DoctorPrescriptionsPage />} />
                <Route path="departments" element={<DepartmentsManagementPage />} />
                <Route path="messages" element={<MessagesPage />} />
                <Route path="support" element={<SupportTicketsPage />} />
                <Route path="knowledge-base" element={<AiKnowledgeBasePage />} />
                <Route path="analytics" element={<DoctorAnalyticsPage />} />
                <Route path="permissions" element={<RolesPermissionsPage />} />
                <Route path="audit-logs" element={<AuditLogsPage />} />
                {/* Common pages */}
                <Route path="profile" element={<ProfilePage />} />
                <Route path="settings" element={<AdminSettingsPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Routes>
            </RoleLayout>
          }
        />
      </Route>

      {/* Catch‑all fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
