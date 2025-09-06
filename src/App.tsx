import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './shared/hooks/useAuth';
import Layout from './shared/components/layout/Layout';
import ProtectedRoute from './shared/components/ProtectedRoute';
import { ROUTES } from './shared/constants';

// Pages
import HomePage from './features/home/pages/HomePage';
import LoginPage from './features/auth/pages/LoginPage';
import RegisterPage from './features/auth/pages/RegisterPage';
// import OTPVerificationPage from './features/auth/pages/OTPVerificationPage';
// import ForgotPasswordPage from './features/auth/pages/ForgotPasswordPage';
// import ResetPasswordPage from './features/auth/pages/ResetPasswordPage';

// Student pages
import StudentDashboard from './features/student/pages/DashboardPage';
import TeachersPage from './features/student/pages/TeachersPage';
import TeacherProfilePage from './features/student/pages/TeacherProfilePage';
import OfferingsPage from './features/student/pages/OfferingsPage';
import OfferingDetailPage from './features/student/pages/OfferingDetailPage';
import SessionsPage from './features/student/pages/SessionsPage';
import PaymentsPage from './features/student/pages/PaymentsPage';

// Teacher pages
import TeacherDashboard from './features/teacher/pages/DashboardPage';
import TeacherProfile from './features/teacher/pages/ProfilePage';
import TeacherOfferings from './features/teacher/pages/OfferingsPage';
import CreateOfferingPage from './features/teacher/pages/CreateOfferingPage';
import EditOfferingPage from './features/teacher/pages/EditOfferingPage';
import CertificatesPage from './features/teacher/pages/CertificatesPage';
import TeacherSessionsPage from './features/teacher/pages/SessionsPage';
import EarningsPage from './features/teacher/pages/EarningsPage';

// Admin pages
import AdminDashboard from './features/admin/pages/DashboardPage';
import AdminTeachersPage from './features/admin/pages/TeachersPage';
import AdminCertificatesPage from './features/admin/pages/CertificatesPage';
import AdminOfferingsPage from './features/admin/pages/OfferingsPage';
import AdminPaymentsPage from './features/admin/pages/PaymentsPage';
import AdminSessionsPage from './features/admin/pages/SessionsPage';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      {/* AuthProvider wrapper */}
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public routes */}
            <Route path={ROUTES.HOME} element={<Layout><HomePage /></Layout>} />
            <Route path={ROUTES.LOGIN} element={<LoginPage />} />
            <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
            {/* <Route path={ROUTES.OTP_VERIFICATION} element={<OTPVerificationPage />} />
            <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
            <Route path={ROUTES.RESET_PASSWORD} element={<ResetPasswordPage />} /> */}
            
            {/* Student routes */}
            <Route
              path={ROUTES.STUDENT.DASHBOARD}
              element={
                <ProtectedRoute requiredRole="student">
                  <Layout><StudentDashboard /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.STUDENT.TEACHERS}
              element={<Layout><TeachersPage /></Layout>}
            />
            <Route
              path={ROUTES.STUDENT.TEACHER_PROFILE}
              element={<Layout><TeacherProfilePage /></Layout>}
            />
            <Route
              path={ROUTES.STUDENT.OFFERINGS}
              element={<Layout><OfferingsPage /></Layout>}
            />
            <Route
              path={ROUTES.STUDENT.OFFERING_DETAIL}
              element={<Layout><OfferingDetailPage /></Layout>}
            />
            <Route
              path={ROUTES.STUDENT.SESSIONS}
              element={
                <ProtectedRoute requiredRole="student">
                  <Layout><SessionsPage /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.STUDENT.PAYMENTS}
              element={
                <ProtectedRoute requiredRole="student">
                  <Layout><PaymentsPage /></Layout>
                </ProtectedRoute>
              }
            />

            {/* Teacher routes */}
            <Route
              path={ROUTES.TEACHER.DASHBOARD}
              element={
                <ProtectedRoute requiredRole="teacher">
                  <Layout><TeacherDashboard /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.TEACHER.PROFILE}
              element={
                <ProtectedRoute requiredRole="teacher">
                  <Layout><TeacherProfile /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.TEACHER.OFFERINGS}
              element={
                <ProtectedRoute requiredRole="teacher">
                  <Layout><TeacherOfferings /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.TEACHER.OFFERING_CREATE}
              element={
                <ProtectedRoute requiredRole="teacher">
                  <Layout><CreateOfferingPage /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.TEACHER.OFFERING_EDIT}
              element={
                <ProtectedRoute requiredRole="teacher">
                  <Layout><EditOfferingPage /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.TEACHER.CERTIFICATES}
              element={
                <ProtectedRoute requiredRole="teacher">
                  <Layout><CertificatesPage /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.TEACHER.SESSIONS}
              element={
                <ProtectedRoute requiredRole="teacher">
                  <Layout><TeacherSessionsPage /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.TEACHER.EARNINGS}
              element={
                <ProtectedRoute requiredRole="teacher">
                  <Layout><EarningsPage /></Layout>
                </ProtectedRoute>
              }
            />

            {/* Admin routes */}
            <Route
              path={ROUTES.ADMIN.DASHBOARD}
              element={
                <ProtectedRoute requiredRole="admin">
                  <Layout><AdminDashboard /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.ADMIN.TEACHERS}
              element={
                <ProtectedRoute requiredRole="admin">
                  <Layout><AdminTeachersPage /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.ADMIN.CERTIFICATES}
              element={
                <ProtectedRoute requiredRole="admin">
                  <Layout><AdminCertificatesPage /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.ADMIN.OFFERINGS}
              element={
                <ProtectedRoute requiredRole="admin">
                  <Layout><AdminOfferingsPage /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.ADMIN.PAYMENTS}
              element={
                <ProtectedRoute requiredRole="admin">
                  <Layout><AdminPaymentsPage /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.ADMIN.SESSIONS}
              element={
                <ProtectedRoute requiredRole="admin">
                  <Layout><AdminSessionsPage /></Layout>
                </ProtectedRoute>
              }
            />

            {/* Catch all route */}
            <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;