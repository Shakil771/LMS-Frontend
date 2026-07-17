import { Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchCurrentUser } from './redux/slices/authSlice';

import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import AuthLayout from './layouts/AuthLayout';
import ProtectedRoute from './routes/ProtectedRoute';
import RoleRoute from './routes/RoleRoute';

import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import CourseDetailsPage from './pages/CourseDetailsPage';
import NotFoundPage from './pages/NotFoundPage';

import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import VerifyEmailPage from './pages/auth/VerifyEmailPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';

import PaymentSuccessPage from './pages/PaymentSuccessPage';
import PaymentCancelPage from './pages/PaymentCancelPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import NotificationsPage from './pages/NotificationsPage';

import MyCoursesPage from './pages/student/MyCoursesPage';
import WishlistPage from './pages/student/WishlistPage';
import CourseLearnPage from './pages/student/CourseLearnPage';
import QuizTakePage from './pages/student/QuizTakePage';
import CertificatePage from './pages/student/CertificatePage';

import InstructorDashboardPage from './pages/instructor/InstructorDashboardPage';
import InstructorCoursesPage from './pages/instructor/InstructorCoursesPage';
import CourseEditorPage from './pages/instructor/CourseEditorPage';
import CurriculumBuilderPage from './pages/instructor/CurriculumBuilderPage';
import CourseStudentsPage from './pages/instructor/CourseStudentsPage';
import InstructorEarningsPage from './pages/instructor/InstructorEarningsPage';

import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminCoursesPage from './pages/admin/AdminCoursesPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';
import AdminPaymentsPage from './pages/admin/AdminPaymentsPage';
import AdminCertificatesPage from './pages/admin/AdminCertificatesPage';

import { ROLES } from './constants/roles';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  return (
    <Routes>
      {/* Public site */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:slug" element={<CourseDetailsPage />} />
        <Route path="/payment/success" element={<PaymentSuccessPage />} />
        <Route path="/payment/cancel" element={<PaymentCancelPage />} />

        {/* Authenticated (any role) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/quiz/:quizId" element={<QuizTakePage />} />
          <Route path="/certificate/:courseId" element={<CertificatePage />} />
        </Route>
      </Route>

      {/* Auth pages */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Route>

      {/* Full-bleed learning page (own layout without dashboard chrome) */}
      <Route element={<ProtectedRoute />}>
        <Route path="/learn/:slug" element={<CourseLearnPage />} />
      </Route>

      {/* Dashboard areas */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />

          {/* Student */}
          <Route element={<RoleRoute allowedRoles={[ROLES.STUDENT]} />}>
            <Route path="/my-courses" element={<MyCoursesPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
          </Route>

          {/* Instructor */}
          <Route element={<RoleRoute allowedRoles={[ROLES.INSTRUCTOR, ROLES.ADMIN]} />}>
            <Route path="/instructor/dashboard" element={<InstructorDashboardPage />} />
            <Route path="/instructor/courses" element={<InstructorCoursesPage />} />
            <Route path="/instructor/courses/new" element={<CourseEditorPage />} />
            <Route path="/instructor/courses/:id/edit" element={<CourseEditorPage />} />
            <Route path="/instructor/courses/:id/curriculum" element={<CurriculumBuilderPage />} />
            <Route path="/instructor/courses/:id/students" element={<CourseStudentsPage />} />
            <Route path="/instructor/earnings" element={<InstructorEarningsPage />} />
          </Route>

          {/* Admin */}
          <Route element={<RoleRoute allowedRoles={[ROLES.ADMIN]} />}>
            <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
            <Route path="/admin/users" element={<AdminUsersPage />} />
            <Route path="/admin/courses" element={<AdminCoursesPage />} />
            <Route path="/admin/categories" element={<AdminCategoriesPage />} />
            <Route path="/admin/payments" element={<AdminPaymentsPage />} />
            <Route path="/admin/certificates" element={<AdminCertificatesPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
